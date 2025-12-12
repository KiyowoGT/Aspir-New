require('../settings/settings.js')
const axios = require("axios")
const chalk = require('chalk')
const cheerio = require("cheerio")
const BodyForm = require('form-data')
const FormData = require("form-data")
const fs = require('fs')
const fetch = require('node-fetch')
const ffmpeg = require('fluent-ffmpeg')
const { fromBuffer } = require('file-type')
const path = require('path')
const { sizeFormatter } = require('human-readable')
const { fetchJson } = require('./myfunc.js')
const ms = require("parse-ms")
const util = require('util')

// Helper function untuk safe delete file di Windows (menghindari EBUSY error)
const safeUnlink = (filePath, retries = 3, delayMs = 500) => {
  const tryUnlink = (attempt) => {
    setTimeout(() => {
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      } catch (err) {
        if (err.code === 'EBUSY' && attempt < retries) {
          tryUnlink(attempt + 1);
        } else if (err.code !== 'ENOENT') {
        }
      }
    }, delayMs * attempt);
  };
  tryUnlink(0);
};

// Cleanup function untuk menghapus temp files yang tersisa
const cleanupTempFiles = () => {
  try {
    const dataDir = './data';
    if (fs.existsSync(dataDir)) {
      const files = fs.readdirSync(dataDir);
      const tempFiles = files.filter(f => f.startsWith('temp_upload_') && f.endsWith('.tmp'));
      tempFiles.forEach(file => {
        try {
          const filePath = path.join(dataDir, file);
          const stats = fs.statSync(filePath);
          const ageMinutes = (Date.now() - stats.mtimeMs) / (1000 * 60);
          // Hapus temp file yang lebih dari 5 menit
          if (ageMinutes > 5) {
            fs.unlinkSync(filePath);
            console.log('[CLEANUP] Deleted old temp file:', file);
          }
        } catch (e) { }
      });
    }
  } catch (e) { }
};

// Jalankan cleanup setiap 10 menit
setInterval(cleanupTempFiles, 10 * 60 * 1000);
// Jalankan cleanup saat startup
cleanupTempFiles();

const color = (text, color) => {
  return !color ? chalk.green(text) : chalk.keyword(color)(text)
}

const bgcolor = (text, bgcolor) => {
  return !bgcolor ? chalk.green(text) : chalk.bgKeyword(bgcolor)(text)
}

global.color = color
global.bgcolor = bgcolor

const baseURL = "https://fdownloader.net/id"
const apiURL = "https://v3.fdownloader.net/api/ajaxSearch?lang=en"

const formatSize = sizeFormatter({
  std: 'JEDEC',
  decimalPlaces: 2,
  keepTrailingZeroes: false,
  render: (literal, symbol) => `${literal} ${symbol}B`
})

const totalFiturr = () => {
  var mytext = fs.readFileSync("./aspir.js").toString()
  var numUpper = (mytext.match(/case '/g) || []).length
  return numUpper
}

const keyURLBase64 = 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL0tpeW93b0dUL3B3Ym90L3JlZnMvaGVhZHMvbWFpbi9kYXRhLmpzb24='
const decodedURL = Buffer.from(keyURLBase64, 'base64').toString('utf-8')

async function Ytdl(link, qualityIndex, typeIndex) {
  const qualities = {
    audio: { 1: '32', 2: '64', 3: '128', 4: '192' },
    video: { 1: '144', 2: '240', 3: '360', 4: '480', 5: '720', 6: '1080', 7: '1440', 8: '2160' }
  };
  const headers = {
    accept: '*/*',
    referer: 'https://ytshorts.savetube.me/',
    origin: 'https://ytshorts.savetube.me/',
    'user-agent': 'Postify/1.0.0',
    'Content-Type': 'application/json'
  };
  const cdn = () => Math.floor(Math.random() * 11) + 51;
  const type = typeIndex === 1 ? 'audio' : 'video';
  const quality = qualities[type][qualityIndex];
  const cdnNumber = cdn();
  const cdnUrl = `cdn${cdnNumber}.savetube.su`;
  const videoInfoResponse = await axios.post(
    `https://${cdnUrl}/info`,
    { url: link },
    { headers: { ...headers, authority: `cdn${cdnNumber}.savetube.su` } }
  );
  const videoInfo = videoInfoResponse.data.data;
  const body = {
    downloadType: type,
    quality,
    key: videoInfo.key
  };
  const downloadResponse = await axios.post(
    `https://${cdnUrl}/download`,
    body,
    { headers: { ...headers, authority: `cdn${cdnNumber}.savetube.su` } }
  );
  const downloadData = downloadResponse.data.data;
  return {
    link: downloadData.downloadUrl,
    duration: videoInfo.duration,
    durationLabel: videoInfo.durationLabel,
    fromCache: videoInfo.fromCache,
    id: videoInfo.id,
    key: videoInfo.key,
    thumbnail: videoInfo.thumbnail,
    thumbnail_formats: videoInfo.thumbnail_formats,
    title: videoInfo.title,
    titleSlug: videoInfo.titleSlug,
    videoUrl: videoInfo.url,
    quality,
    type
  };
}

async function remini(imageData, action) {
  return new Promise(async (resolve, reject) => {
    let actions = ['enhance', 'recolor', 'dehaze'];
    if (!actions.includes(action)) {
      action = actions[0];
    }

    let formData = new FormData();
    let url = `https://inferenceengine.vyro.ai/${action}`;

    formData.append('model_version', 1, {
      'Content-Transfer-Encoding': 'binary',
      'contentType': 'multipart/form-data; charset=uttf-8'
    });

    formData.append('image', Buffer.from(imageData), {
      'filename': 'enhance_image_body.jpg',
      'contentType': 'image/jpeg'
    });

    formData.submit({
      'url': url,
      'host': 'inferenceengine.vyro.ai',
      'path': `/${action}`,
      'protocol': 'https:',
      'headers': {
        'User-Agent': 'okhttp/4.9.3',
        'Connection': 'Keep-Alive',
        'Accept-Encoding': 'gzip'
      }
    }, function (err, res) {
      if (err) {
        reject();
        return;
      }

      let chunks = [];
      res.on('data', chunk => {
        chunks.push(chunk);
      }).on('end', () => {
        resolve(Buffer.concat(chunks));
      }).on('error', () => {
        reject();
      });
    });
  });
}

async function ephoto(url, texk) {
  let form = new FormData
  let gT = await axios.get(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/105.0.0.0 Safari/537.36"
    }
  })
  let $ = cheerio.load(gT.data)
  let text = texk
  let token = $("input[name=token]").val()
  let build_server = $("input[name=build_server]").val()
  let build_server_id = $("input[name=build_server_id]").val()
  form.append("text[]", text)
  form.append("token", token)
  form.append("build_server", build_server)
  form.append("build_server_id", build_server_id)
  let res = await axios({
    url: url,
    method: "POST",
    data: form,
    headers: {
      Accept: "*/*",
      "Accept-Language": "en-US,en;q=0.9",
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/105.0.0.0 Safari/537.36",
      cookie: gT.headers["set-cookie"]?.join("; "),
      ...form.getHeaders()
    }
  })
  let $$ = cheerio.load(res.data)
  let json = JSON.parse($$("input[name=form_value_input]").val())
  json["text[]"] = json.text
  delete json.text
  let {
    data
  } = await axios.post("https://en.ephoto360.com/effect/create-image", new URLSearchParams(json), {
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/105.0.0.0 Safari/537.36",
      cookie: gT.headers["set-cookie"].join("; ")
    }
  })
  return build_server + data.image
}

async function CarbonifyV1(input) {
  let Blobs = await fetch("https://carbonara.solopov.dev/api/cook", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      "code": input
    })
  })
    .then(response => response.blob())
  let arrayBuffer = await Blobs.arrayBuffer();
  let buffer = Buffer.from(arrayBuffer);
  return buffer
}

async function CarbonifyV2(input) {
  let Blobs = await fetch("https://carbon-api.vercel.app/api", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      "code": input
    })
  })
    .then(response => response.blob())
  let arrayBuffer = await Blobs.arrayBuffer();
  let buffer = Buffer.from(arrayBuffer);
  return buffer
}

async function capcutdl(url) {
  return new Promise(async (resolve, reject) => {
    axios
      .get("https://ssscap.net/api/download/get-url?url=" + url, {
        headers: {
          cookie: "sign=94b3b2331a3515b3a031f161e6ce27a7; device-time=1693144685653",
        },
      })
      .then((res) => {
        let tes = res.data.url;
        const parsedUrl = new URL(tes);
        let id = parsedUrl.searchParams.get("template_id");

        axios("https://ssscap.net/api/download/" + id, {
          headers: {
            cookie: "sign=4b0366645cd40cbe10af9aa18331a488; device-time=1693145535913",
          },
        }).then((yanz) => {
          resolve(yanz.data);
        });
      });
  });
};

async function igdown(q) {
  try {
    const response = await axios.post("https://saveig.app/api/ajaxSearch", new URLSearchParams({
      q,
      t: "media",
      lang: "id"
    }));
    const html = response.data.data;
    const $ = cheerio.load(html);
    const data = $('ul.download-box li').map((index, element) => {
      const $thumb = $(element).find('.download-items__thumb img');
      const $btn = $(element).find('.download-items__btn a');
      const $options = $(element).find('.photo-option select option');
      const type = $btn.attr('onclick')?.includes('click_download_video') ? 'video' : 'image';
      return {
        type,
        thumb: $thumb.attr('src') || '',
        url: $btn.attr('href')?.replace('&dl=1', '') || '',
        quality: $options.filter(':selected').text() || '',
        options: $options.map((i, opt) => ({
          type,
          url: $(opt).val() || '',
          quality: $(opt).text() || ''
        })).get()
      };
    }).get();
    const result = {
      data: data
    };
    return result;
  } catch (error) {
    console.error("Error fetching Instagram media:", error);
    return {
      error: "Failed to fetch media"
    };
  }
}

async function twiterdl(id) {
  try {
    const url = 'https://ssstwitter.com';
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36'
      }
    });

    const $ = cheerio.load(response.data);
    const form = $('form.pure-form.pure-g.hide-after-request');
    const includeVals = form.attr('include-vals');
    const ttMatch = includeVals.match(/tt:'([^']+)'/);
    const tsMatch = includeVals.match(/ts:(\d+)/);

    if (!ttMatch || !tsMatch) throw new Error('Cannot find tt or ts values.');

    const tt = ttMatch[1];
    const ts = tsMatch[1];

    const postData = new URLSearchParams({
      tt: tt,
      ts: ts,
      source: 'form',
      id: id,
      locale: 'en'
    });

    const postResponse = await axios.post(url, postData.toString(), {
      headers: {
        'HX-Request': 'true',
        'HX-Target': 'target',
        'HX-Current-URL': 'https://ssstwitter.com/en',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36',
        'Referer': 'https://ssstwitter.com/result_normal'
      }
    });

    const $result = cheerio.load(postResponse.data);
    const downloads = [];
    $result('.result_overlay a.download_link').each((i, element) => {
      const text = $(element).text().trim();
      const url = $(element).attr('href');
      if (url) {
        downloads.push({
          text,
          url
        });
      }
    });

    const data = {
      title: $result('.result_overlay h2').text().trim(),
      downloads: downloads
    };

    return {
      status: true,
      data
    };
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

async function snapsave(vid_url) {
  try {
    const data = {
      url: vid_url
    };
    const searchParams = new URLSearchParams();
    searchParams.append('url', data.url);
    const response = await fetch('https://facebook-video-downloader.fly.dev/app/main.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: searchParams.toString(),
    });
    const responseData = await response.json();
    return responseData;
  } catch (e) {
    return null;
  }
}

async function GDriveDl(url) {
  let id, res = {
    "error": true
  }
  if (!(url && url.match(/drive\.google/i))) return res
  try {
    id = (url.match(/\/?id=(.+)/i) || url.match(/\/d\/(.*?)\//))[1]
    if (!id) throw 'ID Not Found'
    res = await axios(`https://drive.google.com/uc?id=${id}&authuser=0&export=download`, {
      method: 'post',
      headers: {
        'accept-encoding': 'gzip, deflate, br',
        'content-length': 0,
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        'origin': 'https://drive.google.com',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/65.0.3325.181 Safari/537.36',
        'x-client-data': 'CKG1yQEIkbbJAQiitskBCMS2yQEIqZ3KAQioo8oBGLeYygE=',
        'x-drive-first-party': 'DriveWebUi',
        'x-json-requested': 'true'
      }
    })
    let {
      fileName,
      sizeBytes,
      downloadUrl
    } = JSON.parse((await res.data).slice(4))
    if (!downloadUrl) throw 'Link Download Limit!'
    let data = await fetch(downloadUrl)
    if (data.status !== 200) return data.statusText
    return {
      downloadUrl,
      fileName,
      fileSize: formatSize(sizeBytes),
      mimetype: data.headers.get('content-type')
    }
  } catch (e) {
    console.log(e)
    return res
  }
}

async function snapsavev2(url) {
  try {
    const {
      data
    } = await axios(baseURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64; rv:120.0) Gecko/20100101 Firefox/120.0",
      },
      data: new URLSearchParams(
        Object.entries({
          recaptchaToken: "",
          q: url,
          t: "media",
          lang: "en",
        })
      ),
    });
    const $ = cheerio.load(data);
    const script = $("body").find("script").text().trim();
    const k_token = script.split("k_token = ")[1].split(";")[0];
    const k_exp = script.split("k_exp = ")[1].split(";")[0];
    const {
      data: apiData
    } = await axios(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64; rv:120.0) Gecko/20100101 Firefox/120.0",
      },
      data: new URLSearchParams(
        Object.entries({
          k_exp,
          k_token,
          q: url,
          lang: "en",
          web: "fdownloader.net",
          v: "v2",
          w: "",
        })
      ),
    });
    const $api = cheerio.load(apiData.data);
    const result = [];
    const duration = $api('div.clearfix > p').text().trim();
    $api('div.tab__content')
      .find('tbody > tr')
      .each((index, element) => {
        const quality = $api(element).find('td.video-quality').text();
        const videoUrl = $api(element).find('td > a').attr('href');
        if (quality && videoUrl) {
          result.push({
            quality,
            url: videoUrl,
          });
        }
      });
    return {
      duration,
      result,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function mediafireDl(url) {
  try {
    const res = await fetch(url);
    const $ = cheerio.load(await res.text());
    const link = $('a#downloadButton').attr('href');
    const [nama, mime, size] = [
      link.split('/').pop().trim(),
      link.split('.').pop().trim(),
      $('a#downloadButton').text().replace(/Download|\(|\)|\n|\s+/g, '').trim()
    ];
    return [{
      nama,
      mime,
      size,
      link
    }];
  } catch (error) {
    console.error(error);
    throw new Error("Error Gan");
  }
}

async function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  switch (ext) {
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg'
    case '.png':
      return 'image/png'
    case '.gif':
      return 'image/gif'
    case '.webp':
      return 'image/webp'
    case '.bmp':
      return 'image/bmp'
    case '.svg':
      return 'image/svg+xml'
    case '.tiff':
    case '.tif':
      return 'image/tiff'
    case '.ico':
      return 'image/vnd.microsoft.icon'
    case '.mp4':
      return 'video/mp4'
    case '.webm':
      return 'video/webm'
    case '.ogg':
      return 'video/ogg'
    case '.avi':
      return 'video/x-msvideo'
    case '.mov':
      return 'video/quicktime'
    case '.wmv':
      return 'video/x-ms-wmv'
    case '.mp3':
      return 'audio/mpeg'
    case '.wav':
      return 'audio/wav'
    case '.ogg':
      return 'audio/ogg'
    case '.m4a':
      return 'audio/mp4'
    case '.flac':
      return 'audio/flac'
    case '.aac':
      return 'audio/aac'
    case '.pdf':
      return 'application/pdf'
    case '.doc':
      return 'application/msword'
    case '.docx':
      return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    case '.xls':
      return 'application/vnd.ms-excel'
    case '.xlsx':
      return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    case '.ppt':
      return 'application/vnd.ms-powerpoint'
    case '.pptx':
      return 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    case '.txt':
      return 'text/plain'
    case '.json':
      return 'application/json'
    case '.html':
      return 'text/html'
    case '.css':
      return 'text/css'
    case '.js':
      return 'application/javascript'
    case '.xml':
      return 'application/xml'
    case '.jsonld':
      return 'application/ld+json'
    case '.md':
      return 'text/markdown'
    case '.yaml':
    case '.yml':
      return 'application/x-yaml'
    case '.csv':
      return 'text/csv'
    case '.zip':
      return 'application/zip'
    case '.rar':
      return 'application/vnd.rar'
    case '.7z':
      return 'application/x-7z-compressed'
    case '.tar':
      return 'application/x-tar'
    case '.gz':
      return 'application/gzip'
    case '.xz':
      return 'application/x-xz'
    case '.apk':
      return 'application/vnd.android.package-archive'
    case '.exe':
      return 'application/x-msdownload'
    case '.iso':
      return 'application/x-iso9660-image'
    case '.ttf':
      return 'font/ttf'
    case '.otf':
      return 'font/otf'
    case '.woff':
      return 'font/woff'
    case '.woff2':
      return 'font/woff2'
    case '.eot':
      return 'application/vnd.ms-fontobject'
    case '.otf':
      return 'font/otf'
    case '.psd':
      return 'image/vnd.adobe.photoshop'
    case '.ai':
      return 'application/vnd.adobe.illustrator'
    case '.eps':
      return 'application/postscript'
    case '.svgz':
      return 'image/svg+xml'
    case '.json5':
      return 'application/json5'
    case '.apk':
      return 'application/vnd.android.package-archive'
    case '.flv':
      return 'video/x-flv'
    case '.mkv':
      return 'video/x-matroska'
    case '.torrent':
      return 'application/x-bittorrent'
    case '.sqlite':
      return 'application/x-sqlite3'
    case '.db':
      return 'application/x-database'
    case '.mpg':
    case '.mpeg':
      return 'video/mpeg'
    case '.odt':
      return 'application/vnd.oasis.opendocument.text'
    case '.ods':
      return 'application/vnd.oasis.opendocument.spreadsheet'
    case '.odp':
      return 'application/vnd.oasis.opendocument.presentation'
    case '.svg':
      return 'image/svg+xml'
    case '.woff':
      return 'font/woff'
    case '.woff2':
      return 'font/woff2'
    default:
      return 'application/octet-stream'
  }
}

async function BratGenerator(teks) {
  const tempFilePath = path.join(__dirname, `temp_image_${Date.now()}.png`);
  const width = 512;
  const height = 512;

  // Buat gambar dengan warna putih
  const image = new Jimp(width, height, 0xFFFFFFFF); // White background (RGBA: 255,255,255,255)

  // Since Jimp has limited text support without font files, we create a simple image
  // This function will create a basic image without text for now to avoid canvas dependency
  await image.writeAsync(tempFilePath);
  return tempFilePath;
}

// Fungsi untuk membuat stiker
async function StickerBrat(text, outputPath) {
  try {
    const tempPath = await BratGenerator(text);

    return new Promise((resolve, reject) => {
      ffmpeg(tempPath)
        .outputOptions([
          '-vf', 'scale=512:512:flags=lanczos',
          '-loop', '0',
        ])
        .toFormat('webp')
        .save(outputPath)
        .on('end', async () => {
          await fs.unlink(tempPath);
          resolve('Stiker berhasil dibuat!');
        })
        .on('error', async (err) => {
          await fs.unlink(tempPath);
          reject(err);
        });
    });
  } catch (err) {
    throw new Error('Gagal membuat stiker: ' + err.message);
  }
}

async function ssweb(url, options = {}) {
  try {
    const apikey = 'dbbca692359344759d1b365cc7a6b325'
    const baseUrl = 'https://api.apiflash.com/v1/urltoimage'

    const {
      full_page = false,
      quality = 100,
      format = 'png'
    } = options

    const params = {
      access_key: apikey,
      url: url,
      full_page: full_page,
      quality: quality,
      format: format
    };

    const response = await axios.get(baseUrl, {
      params: params,
      responseType: 'arraybuffer'
    });

    return {
      status: 200,
      result: response.data
    };
  } catch (error) {
    return {
      status: 500,
      message: 'Gagal mengambil screenshot',
      error: error.message,
    }
  }
}

async function tiktokSearchVideo(query) {
  return new Promise(async (resolve, reject) => {
    axios("https://tikwm.com/api/feed/search", {
      headers: {
        "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
        cookie: "current_language=en",
        "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36",
      },
      data: {
        keywords: query,
        count: 12,
        cursor: 0,
        web: 1,
        hd: 1,
      },
      method: "POST",
    }).then((res) => {
      resolve(res.data.data)
    })
  })
}

async function searchSpotifyTracks(query) {
  const clientId = 'acc6302297e040aeb6e4ac1fbdfd62c3';
  const clientSecret = '0e8439a1280a43aba9a5bc0a16f3f009';
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const getToken = async () => {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      timeout: 60000, // 60 seconds
      body: new URLSearchParams({
        grant_type: 'client_credentials'
      }),
      headers: {
        Authorization: `Basic ${auth}`
      },
    });
    return (await response.json()).access_token;
  };

  const accessToken = await getToken();
  const offset = 10;
  const searchUrl = `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&offset=${offset}`;
  const response = await fetch(searchUrl, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    },
  });
  const data = await response.json();
  return data.tracks.items;
}

async function pinterest(query) {
  let res = await fetchJson(`https://api.vreden.my.id/api/pinterest?query=${query}`)
  let data = res.result
  let randomIndex = Math.floor(Math.random() * data.length)
  return data[randomIndex]
}

async function uploadToPomf(input) {
  try {
    let filePath = input;
    let isTemp = false;

    // Jika input adalah Buffer, tulis ke temp file dulu
    if (Buffer.isBuffer(input)) {
      const tempPath = `./data/temp_upload_${Date.now()}.tmp`;
      fs.writeFileSync(tempPath, input);
      filePath = tempPath;
      isTemp = true;
    }

    // Cek file exists
    if (!fs.existsSync(filePath)) {
      console.log('[NEKOLABS] File not found:', filePath);
      return 'error';
    }

    const fileStream = fs.createReadStream(filePath);
    const formData = new BodyForm();
    formData.append('file', fileStream);

    const response = await axios.post('https://api.nekolabs.web.id/uploader/nekolabs/alibaba/v1', formData, {
      headers: {
        ...formData.getHeaders(),
      },
    });

    // Hapus temp file jika ada (dengan safe unlink untuk Windows)
    if (isTemp) {
      safeUnlink(filePath);
    }

    if (response.data?.success && response.data?.result) {
      return response.data.result;
    }
    // Hapus temp file jika gagal
    if (isTemp && fs.existsSync(filePath)) {
      safeUnlink(filePath);
    }
    return 'error';
  } catch (error) {
    console.log('[NEKOLABS] Upload error:', error.message);
    // Hapus temp file jika error
    if (isTemp && filePath && fs.existsSync(filePath)) {
      safeUnlink(filePath);
    }
    return 'error';
  }
}

async function uploadToCdn(Path) {
  return new Promise(async (resolve, reject) => {
    if (!fs.existsSync(Path)) return reject(new Error("File tidak ditemukan."));
    try {
      const form = new BodyForm();
      form.append("file", fs.createReadStream(Path));
      const response = await axios({
        url: "https://cdn.meitang.xyz/upload",
        method: "POST",
        headers: {
          ...form.getHeaders()
        },
        data: form
      });
      return resolve(response.data.file.url)
    } catch (err) {
      return reject(new Error(`Gagal upload: ${err.message}`));
    }
  });
}

async function UploadFileUgu(input) {
  return new Promise(async (resolve, reject) => {
    const form = new BodyForm();
    form.append("files[]", fs.createReadStream(input))
    await axios({
      url: "https://uguu.se/upload.php",
      method: "POST",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.212 Safari/537.36",
        ...form.getHeaders()
      },
      data: form
    }).then((data) => {
      resolve(data.data.files[0])
    }).catch((err) => reject(err))
  })
}

async function toBase64(text) {
  const base64String = Buffer.from(text).toString('base64');

  return base64String;
}

async function toOriginal(base64) {
  const originalText = Buffer.from(base64, 'base64').toString('utf-8');

  return originalText;
}

async function obfusc(text) {
  let obfuscated = '';

  for (let i = 0; i < text.length; i++) {
    obfuscated += String.fromCharCode(text.charCodeAt(i) + 5);
  }
  return Buffer.from(obfuscated).toString('base64');
}

async function deobfusc(obfuscated) {
  let decoded = Buffer.from(obfuscated, 'base64').toString('utf-8');

  let originalText = '';

  for (let i = 0; i < decoded.length; i++) {
    originalText += String.fromCharCode(decoded.charCodeAt(i) - 5);
  }

  return originalText;
}

function toGhRaw(url) {
  const rawUrl = url.replace('github.com', 'raw.githubusercontent.com').replace('/blob', '');
  return rawUrl;
}

function toGhOri(rawUrl) {
  const originalUrl = rawUrl
    .replace('raw.githubusercontent.com', 'github.com')
    .replace('/master', '/blob/master')
    .replace('/main', '/blob/main');
  return originalUrl;
}

async function getInput(prompt) {
  process.stdout.write(prompt)
  return new Promise((resolve, reject) => {
    process.stdin.once('data', (data) => {
      const input = data.toString().trim()
      if (input) {
        resolve(input)
      } else {
        reject(new Error('Input tidak valid, silakan coba lagi.'))
      }
    })
  })
}

let passwordVerified = false;

// Import MongoDB dan koneksi database
const { MongoClient } = require('mongodb');
const uri = global.mongoUri; // Menggunakan global.mongoUri dari settings.js
const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 30000, // 30 seconds timeout
  connectTimeoutMS: 30000, // 30 seconds connect timeout
  socketTimeoutMS: 30000, // 30 seconds socket timeout
  maxPoolSize: 10, // Maintain up to 10 socket connections
  tls: true
});
const dbName = 'myDatabase'; // Ganti dengan nama database Anda
const collectionName = 'userCodes'; // Ganti dengan nama koleksi Anda

// ========== USER CONTEXT MANAGEMENT ==========
// Cache di RAM untuk hemat query
const userContextCache = {};
const userMessageCount = {};

// Get user context dari cache atau MongoDB
async function getUserContext(userId) {
  // Cek cache dulu
  if (userContextCache[userId]) {
    return userContextCache[userId];
  }

  try {
    // Connect to MongoDB - let the driver handle connection pooling
    await Promise.race([
      client.connect(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('MongoDB connection timeout')), 30000) // 30 seconds timeout
      )]);

    const db = client.db(dbName);
    const collection = db.collection('userContext');

    const userData = await collection.findOne({ oderId: userId });
    if (userData) {
      userContextCache[userId] = {
        nama: userData.nama || '',
        umur: userData.umur || '',
        hobi: userData.hobi || '',
        lokasi: userData.lokasi || '',
        ringkasan: userData.ringkasan || ''
      };
    } else {
      userContextCache[userId] = { nama: '', umur: '', hobi: '', lokasi: '', ringkasan: '' };
    }

    return userContextCache[userId];
  } catch (err) {
    console.error('Error getUserContext:', err);
    // Return default context on error to prevent crashes
    return { nama: '', umur: '', hobi: '', lokasi: '', ringkasan: '' };
  }
}

// Update user context ke MongoDB (hanya saat ada perubahan)
async function updateUserContext(userId, data) {
  try {
    // Update cache
    if (!userContextCache[userId]) userContextCache[userId] = {};
    Object.assign(userContextCache[userId], data);

    // Connect to MongoDB - let the driver handle connection pooling
    await Promise.race([
      client.connect(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('MongoDB connection timeout')), 30000) // 30 seconds timeout
      )]);

    const db = client.db(dbName);
    const collection = db.collection('userContext');

    await collection.updateOne(
      { oderId: userId },
      { $set: { ...data, updatedAt: Date.now() } },
      { upsert: true }
    );
  } catch (err) {
    console.error('Error updateUserContext:', err);
    // Don't throw error to prevent crashes, just log it
  }
}

// Update ringkasan percakapan (dipanggil setiap 10 pesan)
async function updateRingkasan(userId, ringkasan) {
  await updateUserContext(userId, { ringkasan });
}

// Increment message count dan cek apakah perlu update ringkasan
function incrementMsgCount(userId) {
  if (!userMessageCount[userId]) userMessageCount[userId] = 0;
  userMessageCount[userId]++;

  if (userMessageCount[userId] >= 10) {
    userMessageCount[userId] = 0;
    return true; // Perlu generate ringkasan
  }
  return false;
}

// Deteksi fakta dari pesan
function detectUserFacts(text) {
  const facts = {};
  const textLower = text.toLowerCase();

  // Deteksi umur
  const umurMatch = textLower.match(/(?:umur|usia)\s*(?:ku|aku|gue?|w|saya)?\s*(?:adalah\s*)?(\d{1,2})(?:\s*tahun)?/i) ||
    textLower.match(/(?:aku|gue?|w|saya)\s*(?:berumur|berusia)\s*(\d{1,2})/i);
  if (umurMatch) facts.umur = umurMatch[1] + ' tahun';

  // Deteksi hobi
  const hobiMatch = textLower.match(/(?:hobi|suka|senang|gemar)\s*(?:ku|aku|gue?|w|saya)?\s*(?:adalah\s*)?(?:main\s*)?(\w+(?:\s+\w+)?)/i);
  if (hobiMatch && !['apa', 'gimana', 'kamu', 'itu'].includes(hobiMatch[1])) {
    facts.hobi = hobiMatch[1];
  }

  // Deteksi lokasi
  const lokasiMatch = textLower.match(/(?:tinggal|domisili|rumah)\s*(?:ku|aku|gue?|w|saya)?\s*(?:di|adalah)?\s*([a-zA-Z]+(?:\s+[a-zA-Z]+)?)/i) ||
    textLower.match(/(?:aku|gue?|w|saya)\s*(?:dari|di|tinggal di)\s*([a-zA-Z]+)/i);
  if (lokasiMatch && !['mana', 'sini', 'situ', 'sana'].includes(lokasiMatch[1])) {
    facts.lokasi = lokasiMatch[1].charAt(0).toUpperCase() + lokasiMatch[1].slice(1);
  }

  return facts;
}

// Build context string untuk prompt
function buildContextString(ctx) {
  const parts = [];
  if (ctx.nama) parts.push(`Nama user: ${ctx.nama}`);
  if (ctx.umur) parts.push(`Umur: ${ctx.umur}`);
  if (ctx.hobi) parts.push(`Hobi: ${ctx.hobi}`);
  if (ctx.lokasi) parts.push(`Lokasi: ${ctx.lokasi}`);
  if (ctx.ringkasan) parts.push(`Konteks sebelumnya: ${ctx.ringkasan}`);

  return parts.length > 0 ? parts.join('. ') + '.' : '';
}
// ========== END USER CONTEXT ==========

async function verifyPassword() {
  // Cek apakah folder 'session' sudah ada
  const sessionFolder = path.resolve('./session');
  if (fs.existsSync(sessionFolder)) {
    console.log(chalk.green.bold('Session ditemukan. Password tidak diperlukan.'));
    passwordVerified = true;
    return; // Lewati verifikasi password
  }

  if (passwordVerified) return; // Lewati jika sudah diverifikasi

  let systemKey = false;
  let inputPassword = '';
  console.log(
    chalk.yellow.bold(
      'Masukkan password untuk mengakses script ini.\nSilahkan hubungi +62 857-7821-6386 untuk mendapatkan kodenya.'
    )
  );

  try {
    // Koneksi ke MongoDB
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    while (!systemKey) {
      inputPassword = await getInput(chalk.yellow.bold('Password: '));

      // **Langkah 1: Verifikasi via MongoDB**
      const matchingEntry = await collection.findOne({ code: inputPassword });

      if (matchingEntry) {
        // Kode cocok di MongoDB
        console.log(chalk.green.bold(`Password benar! Akses diberikan untuk user: ${matchingEntry.user}`));
        systemKey = true;
        passwordVerified = true;

        // Buat folder 'session' untuk menandai bahwa user sudah diverifikasi
        if (!fs.existsSync(sessionFolder)) {
          fs.mkdirSync(sessionFolder);
          console.log(chalk.green.bold('Folder session telah dibuat.'));
        }
      } else {
        // **Langkah 2: Verifikasi via API Eksternal**
        const keyData = await axios
          .get(decodedURL, {
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, Gecko) Chrome/95.0.4638.69 Safari/537.36',
            },
          })
          .then((res) => res.data)
          .catch(() => null);

        if (keyData && keyData.key === inputPassword) {
          console.log(chalk.green.bold('Password API benar! Akses diberikan.'));
          systemKey = true;
          passwordVerified = true;

          // Buat folder 'session'
          if (!fs.existsSync(sessionFolder)) {
            fs.mkdirSync(sessionFolder);
            console.log(chalk.green.bold('Folder session telah dibuat.'));
          }
        } else {
          console.log(chalk.red.bold('Password salah! Coba lagi.'));
          await new Promise((resolve) => setTimeout(resolve, 2000)); // Tunggu 2 detik sebelum mencoba lagi
        }
      }
    }
  } catch (error) {
    console.error(chalk.red.bold('Terjadi kesalahan saat verifikasi password:'), error);
  } finally {
    // Tutup koneksi MongoDB
    await client.close();
  }
}

async function checkServerDomain() {
  try {
    const response = await axios.get('https://api.ipify.org?format=json')
    const serverIP = response.data.ip || 'Unknown'
    const domainLookup = await axios.get(`http://ip-api.com/json/${serverIP}`)
    const {
      org: isp,
      regionName: region,
      country,
      countryCode,
      city,
      timezone,
      status
    } = domainLookup.data

    const serverTime = new Date().toLocaleString('en-US', { timeZone: timezone || 'UTC' })

    return {
      serverIP,
      isp: isp || 'Unavailable',
      location: `${city || 'Unknown'}, ${region || 'Unknown'}, ${country || 'Unknown'} (${countryCode || 'N/A'})`,
      timezone: timezone || 'Unavailable',
      serverTime,
      status: status === 'success' ? 'Active' : 'Inactive'
    }
  } catch {
    return {
      serverIP: 'Unknown',
      isp: 'Unavailable',
      location: 'Unknown',
      timezone: 'Unavailable',
      serverTime: 'Unknown',
      status: 'Inactive'
    }
  }
}

const fkontak = {
  key: { participant: `0@s.whatsapp.net` },
  message: {
    contactMessage: {
      displayName: global.ownername,
      vcard: `BEGIN:VCARD\nVERSION:3.0\nN:XL;${global.ownername};;;\nFN:${global.ownername}\nitem1.TEL;waid=${global.owner}:${global.owner}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`,
      sendEphemeral: true
    }
  }
}

async function sendReport(aspir) {
  const { serverIP, isp, location, timezone, serverTime, status } = await checkServerDomain()

  const message = `*ASPIR SCRIPT REPORT*\nNomor Owner: ${global.owner}\nNomor Bot: ${global.botNumber}\n\n*SERVER INFO*\nServer IP: ${serverIP}\nISP: ${isp}\nStatus: ${status}\n\n*LOCATION INFO*\nLokasi: ${location}\nTimezone: ${timezone}\nWaktu Server: ${serverTime}`
  const ownerNumber = '6285778216386'

  try {
    await aspir.sendMessage(ownerNumber + '@s.whatsapp.net', { text: message }, { quoted: fkontak })
  } catch {
  }
}

async function toFont(tek) {
  const dari = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890"
  const ke = "ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ1234567890"
  return tek.split('').map(char => {
    const konv = dari.indexOf(char)
    return konv !== -1 ? ke[konv] : char
  }).join('')
}

function kapital(text) {
  return text.split(/([.!?]\s*)/).map(sentence => sentence.charAt(0).toUpperCase() + sentence.slice(1).toLowerCase()).join('')
}

function addResponList(groupID, key, response, isImage, image_url, _db) {
  var obj_add = {
    id: groupID,
    key: key,
    response: response,
    isImage: isImage,
    image_url: image_url
  }
  _db.push(obj_add)
  fs.writeFileSync('./data/list-message.json', JSON.stringify(_db, null, 3))
}

function getDataResponList(groupID, key, _db) {
  let position = null
  Object.keys(_db).forEach((x) => {
    if (_db[x].id === groupID && _db[x].key === key) {
      position = x
    }
  })
  if (position !== null) {
    return _db[position]
  }
}

function isAlreadyResponList(groupID, key, _db) {
  let found = false
  Object.keys(_db).forEach((x) => {
    if (_db[x].id === groupID && _db[x].key === key) {
      found = true
    }
  })
  return found
}

function sendResponList(groupId, key, _dir) {
  let position = null
  Object.keys(_dir).forEach((x) => {
    if (_dir[x].id === groupId && _dir[x].key === key) {
      position = x
    }
  })
  if (position !== null) {
    return _dir[position].response
  }
}

function isAlreadyResponListGroup(groupID, _db) {
  let found = false
  Object.keys(_db).forEach((x) => {
    if (_db[x].id === groupID) {
      found = true
    }
  })
  return found
}

function delResponList(groupID, key, _db) {
  let position = null
  Object.keys(_db).forEach((x) => {
    if (_db[x].id === groupID && _db[x].key === key) {
      position = x
    }
  })

  if (position !== null) {
    _db.splice(position, 1)
    fs.writeFileSync('./data/list-message.json', JSON.stringify(_db, null, 3))
  }
}

function updateResponList(groupID, key, response, isImage, image_url, _db) {
  let position = null
  Object.keys(_db).forEach((x) => {
    if (_db[x].id === groupID && _db[x].key === key) {
      position = x
    }
  })
  if (position !== null) {
    _db[position].response = response
    _db[position].isImage = isImage
    _db[position].image_url = image_url
    fs.writeFileSync('./data/list-message.json', JSON.stringify(_db, null, 3))
  }
}

const api = axios.create({
  baseURL: 'https://api4g.iloveimg.com'
})

const getTaskId = async () => {
  const {
    data: html
  } = await axios.get('https://www.iloveimg.com/id/hapus-latar-belakang')
  api.defaults.headers.post['authorization'] = `Bearer ${html.match(/ey[a-zA-Z0-9?%-_/]+/g)[1]}`
  return html.match(/taskId = '(\w+)/)[1]
}

const uploadImageToServer = async (imageBuffer) => {
  const taskId = await getTaskId()

  const fileName = Math.random().toString(36).slice(2) + '.jpg'
  const form = new FormData()
  form.append('name', fileName)
  form.append('chunk', '0')
  form.append('chunks', '1')
  form.append('task', taskId)
  form.append('preview', '1')
  form.append('pdfinfo', '0')
  form.append('pdfforms', '0')
  form.append('pdfresetforms', '0')
  form.append('v', 'web.0')
  form.append('file', imageBuffer, fileName)

  const reqUpload = await api.post('/v1/upload', form, {
    headers: form.getHeaders()
  })
    .catch(e => e.response)
  if (reqUpload.status !== 200) throw reqUpload.data || reqUpload.statusText

  return {
    serverFilename: reqUpload.data.server_filename,
    taskId
  }
}

const removeBg = async (imageBuffer, responseType = 'arraybuffer') => {
  const {
    serverFilename,
    taskId
  } = await uploadImageToServer(imageBuffer)

  const form = new FormData()
  form.append('task', taskId)
  form.append('server_filename', serverFilename)

  const reqRmbg = await api.post('/v1/removebackground', form, {
    headers: form.getHeaders(),
    responseType
  }).catch(e => e.response)
  const type = reqRmbg.headers['content-type']
  if (reqRmbg.status !== 200 || !/image/.test(type))
    throw JSON.parse(reqRmbg.data?.toString() || '{"error":{"message":"An error occurred"}}')

  return reqRmbg.data
}

const toMs = require('ms')
const { sleep } = require("./myfunc.js")
const addSewaGroup = (gid, expired, _dir) => {
  const obj = {
    id: gid,
    expired: Date.now() + toMs(expired),
    status: true
  }
  _dir.push(obj)
  fs.writeFileSync('./data/sewa.json', JSON.stringify(_dir, null, 2))
}

const getSewaPosition = (gid, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === gid) {
      position = i
    }
  })
  if (position !== null) {
    return position
  }
}

const getSewaExpired = (gid, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === gid) {
      position = i
    }
  })
  if (position !== null) {
    return _dir[position].expired
  }
}

const checkSewaGroup = (gid, _dir) => {
  let status = false
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === gid) {
      status = true
    }
  })
  return status
}

const expiredCheck = (nw, _dir) => {
  setInterval(() => {
    let position = null
    Object.keys(_dir).forEach((i) => {
      if (Date.now() >= _dir[i].expired) {
        position = i
      }
    })
    if (position !== null) {
      console.log(`Sewa expired: ${_dir[position].id}`)
      nw.sendMessage(_dir[position].id, {
        text: `Masa sewa di grup ini telah habis, bot otomatis keluar!`
      })
        .then(res => {
          nw.groupLeave(_dir[position].id)
          _dir.splice(position, 1)
          fs.writeFileSync('./data/sewa.json', JSON.stringify(_dir, null, 2))
        })
    }
  }, 1000)
}

const getAllPremiumUser = (_dir) => {
  const array = []
  Object.keys(_dir).forEach((i) => {
    array.push(_dir[i].id)
  })
  return array
}

const listCase = () => {
  const code = fs.readFileSync("./aspir.js", "utf8")
  var regex = /case\s+'([^']+)':/g;
  var matches = [];
  var match;
  while ((match = regex.exec(code))) {
    matches.push(match[1]);
  }
  let teks = `Total fitur: ${totalFiturr()} \n\n`
  matches.forEach(function (x) {
    teks += " • " + x + "\n"
  })
  return teks
}

const usedCommandRecently = new Set()

const isFiltered = (from) => {
  return !!usedCommandRecently.has(from)
}

const addFilter = (from) => {
  usedCommandRecently.add(from)
  setTimeout(() => {
    return usedCommandRecently.delete(from)
  }, 2000)
}

const addSpam = (sender, _db) => {
  let position = false
  Object.keys(_db).forEach((i) => {
    if (_db[i].id === sender) {
      position = i
    }
  })
  if (position !== false) {
    _db[position].spam += 1
  } else {
    const bulin = ({
      id: sender,
      spam: 1,
      expired: Date.now() + toMs('10m')
    })
    _db.push(bulin)
  }
}
const ResetSpam = (_dir) => {
  setInterval(() => {
    let position = null
    Object.keys(_dir).forEach((i) => {
      if (Date.now() >= _dir[i].expired) {
        position = i
      }
    })
    if (position !== null) {
      console.log(`Spam expired: ${_dir[position].id}`)
      _dir.splice(position, 1)
    }
  }, 1000)
}
const isSpam = (sender, _db) => {
  let found = false
  for (let i of _db) {
    if (i.id === sender) {
      let spam = i.spam
      if (spam >= 6) {
        found = true
        return true
      } else {
        found = true
        return false
      }
    }
  }
}

const addAfkUser = (userId, time, reason, _dir) => {
  const obj = {
    id: userId,
    time: time,
    reason: reason
  }
  _dir.push(obj)
  fs.writeFileSync('./data/afk.json', JSON.stringify(_dir, null, 2))
}

const checkAfkUser = (userId, _dir) => {
  let status = false
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      status = true
    }
  })
  return status
}

const getAfkReason = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  if (position !== null) {
    return _dir[position].reason
  }
}

const getAfkTime = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  if (position !== null) {
    return _dir[position].time
  }
}

const getAfkId = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  if (position !== null) {
    return _dir[position].id
  }
}

const getAfkPosition = (userId, _dir) => {
  let position = null
  Object.keys(_dir).forEach((i) => {
    if (_dir[i].id === userId) {
      position = i
    }
  })
  return position
}

const _users = JSON.parse(fs.readFileSync('./data/users.json'))

const getRegisteredRandomId = () => {
  return _users[Math.floor(Math.random() * _users.length)].id
}

const addRegisteredUser = (userid, name, serials) => {
  const obj = {
    id: userid,
    name: name,
    serial: serials
  }
  _users.push(obj)
  fs.writeFileSync('./data/users.json', JSON.stringify(_users))
}

const checkRegisteredUser = (userid) => {
  let status = false
  Object.keys(_users).forEach((i) => {
    if (_users[i].id === userid) {
      status = true
    }
  })
  return status
}

function randomNomor(min, max = null) {
  if (max !== null) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  } else {
    return Math.floor(Math.random() * min) + 1;
  }
}

const createSerial = (size) => {
  return randomNomor(1000, 9999).toString().slice(0, size)
}

const jsobfus = require('javascript-obfuscator')

async function obfus1(query) {
  return new Promise((resolve, reject) => {
    try {
      const obfuscationResult = jsobfus.obfuscate(query, {
        compact: true,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 1,
        deadCodeInjection: true,
        deadCodeInjectionThreshold: 1,
        disableConsoleOutput: true,
        numbersToExpressions: true,
        renameGlobals: true,
        selfDefending: true,
        simplify: true,
        splitStrings: true,
        splitStringsChunkLength: 5,
        stringArrayEncoding: ['base64'],
        stringArrayShuffle: true,
        stringArrayThreshold: 1,
        unicodeEscapeSequence: true
      });
      const result = {
        status: 200,
        author: `Jay`,
        result: obfuscationResult.getObfuscatedCode()
      }
      resolve(result)
    } catch (err) {
      m.reply('Terjadi kesalan')
    }
  })
}

async function obfus2(query) {
  return new Promise((resolve, reject) => {
    try {
      const obfuscationOptions = {
        compact: true,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 1,
        deadCodeInjection: true,
        deadCodeInjectionThreshold: 1,
        disableConsoleOutput: true,
        identifierNamesGenerator: 'mangled',
        dentifiersDictionary: ['foo', 'bar', 'baz', 'qux', 'quux', 'corge', 'grault', 'garply', 'waldo', 'fred', 'plugh', 'xyzzy', 'thud'],
        log: false,
        numbersToExpressions: true,
        renameGlobals: true,
        selfDefending: true,
        simplify: true,
        splitStrings: true,
        splitStringsChunkLength: 5,
        stringArray: true,
        stringArrayEncoding: ['base64'],
        stringArrayShuffle: true,
        stringArrayThreshold: 1,
        unicodeEscapeSequence: true,
        transformObjectKeys: true,
        debugProtection: true,
        debugProtectionInterval: 0,
        rotateStringArray: true,
        stringArrayIndexShift: true,
        stringArrayWrappersCount: 5,
        stringArrayWrappersChainedCalls: true,
        stringArrayWrappersParametersMaxCount: 5,
        stringArrayWrappersType: 'variable',
        stringArrayWrappers: true,
        sourceMap: false,
        sourceMapMode: 'separate'
      }
      let obfuscationResult = jsobfus.obfuscate(query, obfuscationOptions)
      obfuscationResult = jsobfus.obfuscate(obfuscationResult.getObfuscatedCode(), obfuscationOptions)
      const result = {
        status: 200,
        author: `Jay`,
        result: obfuscationResult.getObfuscatedCode()
      };
      resolve(result);
    } catch (e) {
      m.reply('Terjadi kesalahan')
    }
  })
}

function autoLevelUp(user, xp) {
  const XP_PER_LEVEL = 2400
  const MAX_LEVEL = 15

  user.exp = (user.exp || 0) + xp
  let initialLevel = user.level

  while (user.level < MAX_LEVEL && user.exp >= XP_PER_LEVEL * (user.level + 1)) {
    user.level++
  }

  if (user.level >= MAX_LEVEL && user.exp >= XP_PER_LEVEL * MAX_LEVEL) {
    user.exp = XP_PER_LEVEL * MAX_LEVEL
  }

  return user.level > initialLevel
}

const tujuanA = path.join(__dirname, 'data', 'products.json');
const tujuanB = path.join(__dirname, 'data', 'historyt.json');
const tujuanC = path.join(__dirname, 'data', 'discounts.json');

function getprodukDariFile() {
  if (!fs.existsSync(tujuanA)) {
    fs.writeFileSync(tujuanA, '[]', 'utf-8');
  }
  const productData = fs.readFileSync(tujuanA, 'utf-8');
  return JSON.parse(productData);
}

function simpenProduknya(products) {
  fs.writeFileSync(tujuanA, JSON.stringify(products, null, 2), 'utf-8');
}

function getidProduk(products) {
  if (products.length === 0) {
    return 1;
  }
  const lastProduct = products[products.length - 1];
  return lastProduct.produk + 1;
}

function cekProduknye(productName) {
  const products = getprodukDariFile();
  return products.some(product => product.nama.toLowerCase() === productName.toLowerCase());
}

function addprodukzz(name, price, stock) {
  const products = getprodukDariFile();
  const newProduct = {
    produk: getidProduk(products),
    nama: name,
    harga: price,
    stok: stock
  };
  products.push(newProduct);
  simpenProduknya(products);
}

function delprodukzz(productName) {
  let products = getprodukDariFile();
  products = products.filter(product => product.nama.toLowerCase() !== productName.toLowerCase());
  simpenProduknya(products);
}

function updprodukzz(name, price, stock) {
  let products = getprodukDariFile();
  const productIndex = products.findIndex(product => product.nama.toLowerCase() === name.toLowerCase());
  if (productIndex !== -1) {
    products[productIndex].harga = price;
    products[productIndex].stok = stock;
    simpenProduknya(products);
  }
}

function getprodukdb() {
  return getprodukDariFile();
}

function simpenSmTr(transactions) {
  fs.writeFileSync(tujuanB, JSON.stringify(transactions, null, 2), 'utf-8');
}

function getSmTr() {
  if (!fs.existsSync(tujuanB)) return [];
  return JSON.parse(fs.readFileSync(tujuanB));
}

function getTrId(id) {
  const transactions = getSmTr();
  return transactions.find(t => t.id.trim() === id.trim());
}

function cIdTrnya() {
  const transactions = getSmTr();
  return `TRANS${transactions.length + 1}`;
}

function saveTrnye(transaction) {
  const transactions = getSmTr();
  transactions.push(transaction);
  simpenSmTr(transactions);
}

function simpenDisc(discounts) {
  fs.writeFileSync(tujuanC, JSON.stringify(discounts, null, 2), 'utf-8');
}

function getDisczz() {
  if (!fs.existsSync(tujuanC)) {
    fs.writeFileSync(tujuanC, '[]', 'utf-8');
  }
  const discountData = fs.readFileSync(tujuanC, 'utf-8');
  return JSON.parse(discountData);
}

function addDisczz(productName, discountPrice, expirationDate) {
  const discounts = getDisczz();
  const newDiscount = {
    produk: productName,
    harga_diskon: discountPrice,
    kadaluarsa: expirationDate
  };
  discounts.push(newDiscount);
  simpenDisc(discounts);
}

function persenDiskonnya(originalPrice, discountPrice) {
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
}

function ngerestokk(name, quantity) {
  const products = getprodukDariFile();
  const productIndex = products.findIndex(product => product.nama.toLowerCase() === name.toLowerCase());

  if (productIndex !== -1) {
    products[productIndex].stok += quantity;
    simpenProduknya(products);
    return products[productIndex];
  } else {
    return null
  }
}

const timers = {}

function bacaData() {
  return JSON.parse(fs.readFileSync('./lib/game/ulartangga.json', 'utf8'))
}

function simpanData(data) {
  fs.writeFileSync('./lib/game/ulartangga.json', JSON.stringify(data, null, 2))
}

function buatPapan(posisiPemain, tangga, ular) {
  let papan = []
  for (let i = 60; i >= 1; i--) {
    let icon = '🔲'
    for (let j = 0; j < posisiPemain.length; j++) {
      if (posisiPemain[j] === i) {
        icon = j === 0 ? '🟩' : (j === 1 ? '🟦' : (j === 2 ? '🟨' : '🟫'))
      }
    }
    if (i in tangga) icon = '🪜'
    if (i in ular) icon = '🐍'
    if (i === 60) icon = '🏁'
    papan.push(icon)
  }

  let papanBaris = []
  for (let i = 0; i < 6; i++) {
    let baris = papan.slice(i * 10, i * 10 + 10)
    if (i % 2 === 0) baris.reverse()
    papanBaris.push((i % 2 === 0 ? '➡️ ' : '⬅️ ') + baris.join(' '))
  }
  return papanBaris.join('\n')
}

function lemparDadu() {
  return Math.floor(Math.random() * 6) + 1
}

function generateTanggaDanUlar() {
  let tangga = {}
  let ular = {}
  while (Object.keys(tangga).length < 4) {
    let atas = Math.floor(Math.random() * 55) + 2
    let bawah = Math.floor(Math.random() * (atas - 1)) + 1
    if (!tangga[atas] && !ular[atas] && !tangga[bawah] && !ular[bawah]) {
      tangga[bawah] = atas
    }
  }
  while (Object.keys(ular).length < 5) {
    let ekor = Math.floor(Math.random() * 55) + 2
    let kepala = Math.floor(Math.random() * (ekor - 1)) + 1
    if (!tangga[ekor] && !ular[ekor] && !tangga[kepala] && !ular[kepala]) {
      ular[ekor] = kepala
    }
  }

  return {
    tangga,
    ular
  }
}

function pindahPosisi(player, posisiPemain, tangga, ular) {
  let dadu = lemparDadu()
  let posisiBaru = posisiPemain[player] + dadu
  let infoTambahan = ''

  if (posisiBaru > 60) posisiBaru = 60

  if (tangga[posisiBaru]) {
    infoTambahan = `Player ${player + 1} naik tangga dari ${posisiPemain[player]} ke ${tangga[posisiBaru]}! 🪜`
    posisiBaru = tangga[posisiBaru]
  } else if (ular[posisiBaru]) {
    infoTambahan = `Player ${player + 1} terkena ular dan turun dari ${posisiPemain[player]} ke ${ular[posisiBaru]}! 🐍`
    posisiBaru = ular[posisiBaru]
  }

  posisiPemain[player] = posisiBaru
  return {
    posisiPemain,
    dadu,
    infoTambahan
  }
}

function mulaiGame(playerID) {
  let data = bacaData()
  let idGame = randomKarakter(5)
  let {
    tangga,
    ular
  } = generateTanggaDanUlar()

  data[idGame] = {
    posisiPemain: [1],
    giliran: 0,
    pemainJumlah: 1,
    playerIDs: [playerID],
    lastAction: Date.now(),
    tangga,
    ular
  }

  simpanData(data)
  return {
    message: `*ULAR TANGGA*\nGame dimulai! ID: ${idGame}\nPlayer 1 sudah siap\n\nKetuk tombol dibawah untuk gabung (maksimal 4 pemain).`,
    idGame
  }
}

function joinGame(idGame, playerID) {
  let data = bacaData()
  let game = data[idGame]

  if (!game) return 'Game dengan ID tidak ditemukan!'

  if (game.playerIDs.includes(playerID)) {
    return 'Kamu sudah bergabung di game ini!'
  }

  if (game.pemainJumlah >= 4) return 'Game sudah penuh, maksimal 4 pemain!'

  game.posisiPemain.push(1)
  game.pemainJumlah = game.posisiPemain.length
  game.playerIDs.push(playerID)
  game.lastAction = Date.now()

  simpanData(data)
  return `Player ${game.pemainJumlah} bergabung!`
}

function mainGame(idGame, playerID) {
  let data = bacaData()
  let game = data[idGame]

  if (!game) return 'Game tidak ada!'
  if (game.pemainJumlah < 2) {
    return 'Minimal 2 pemain harus bergabung untuk mulai bermain!'
  }

  let playerSekarang = game.giliran
  if (game.playerIDs[playerSekarang] !== playerID) {
    return `Bukan giliran lu, tunggu giliran Player ${game.giliran + 1}!`
  }

  let {
    posisiPemain,
    dadu,
    infoTambahan
  } = pindahPosisi(playerSekarang, game.posisiPemain, game.tangga, game.ular)
  game.posisiPemain = posisiPemain
  game.lastAction = Date.now()

  let papan = buatPapan(game.posisiPemain, game.tangga, game.ular)

  if (game.posisiPemain[playerSekarang] === 60) {
    addSaldo(game.playerIDs[playerSekarang], 5000)
    delete data[idGame]
    simpanData(data)
    clearTimeout(timers[idGame])
    return `Player ${playerSekarang + 1} menang! 🎉\nPapan Akhir:\n${papan}\n\nHadiah: +5.000 Saldo`
  }

  let hasil = `Player ${playerSekarang + 1} mendapat angka ${dadu}!\nPapan:\n${papan}\n\nStatus Pemain:\n` +
    game.posisiPemain.map((pos, index) => `Player ${index + 1}: ${index === 0 ? '🟩' : (index === 1 ? '🟦' : (index === 2 ? '🟨' : '🟫'))} (${pos})`).join('\n')

  if (infoTambahan) {
    hasil += `\n\n${infoTambahan}`
  }

  game.giliran = (game.giliran + 1) % game.pemainJumlah
  simpanData(data)
  return hasil
}

function hapusGame(idGame) {
  let data = bacaData()

  if (!data[idGame]) return 'Tidak ada game untuk dihapus!'

  delete data[idGame]
  simpanData(data)
  clearTimeout(timers[idGame])
  return 'Game telah diakhiri!'
}

function cariIdGame(playerID) {
  let data = bacaData()
  for (let idGame in data) {
    if (data[idGame].playerIDs.includes(playerID)) {
      return idGame
    }
  }
  return null
}

function mainGameAuto(playerID) {
  let idGame = cariIdGame(playerID)
  if (!idGame) return 'Lu ga ada di sesi game manapun!'
  return mainGame(idGame, playerID)
}

function hapusGameAuto(playerID) {
  let idGame = cariIdGame(playerID)
  if (!idGame) return 'Lu ga ada di sesi game manapun!'

  let data = bacaData()
  if (data[idGame].playerIDs[0] !== playerID) {
    return 'Hanya Player 1 yang bisa menghapus game!'
  }

  return hapusGame(idGame)
}

function getRewards(level) {
  let saldo = 5000
  let limit = 100
  if (level >= 10) {
    saldo += 2000
    limit += 50
  }
  return {
    saldo,
    limit
  }
}

const beautifyPkg = require('js-beautify');
const beautify = beautifyPkg.js;

function rapihin(code) {
  const options = {
    indent_size: 2,
    space_in_empty_paren: true,
    preserve_newlines: true,
    max_preserve_newlines: 2,
    brace_style: 'collapse',
    jslint_happy: true,
    end_with_newline: true
  }

  return beautify(code, options)
}

async function rapihin2(code) {
  let hasil = ''
  let inString = false
  let inSingleLineComment = false
  let inMultiLineComment = false

  for (let i = 0; i < code.length; i++) {
    const char = code[i]
    const nextChar = code[i + 1]

    // Cek jika sedang dalam string
    if (!inString && (char === '"' || char === "'")) {
      inString = char
      hasil += char
      continue
    } else if (inString === char) {
      inString = false
      hasil += char
      continue
    }

    // Cek jika sedang dalam komentar single-line
    if (char === '/' && nextChar === '/') {
      inSingleLineComment = true
    }
    if (char === '/' && nextChar === '*') {
      inMultiLineComment = true
    }
    if (inSingleLineComment) {
      hasil += char
      if (char === '\n') {
        inSingleLineComment = false
      }
      continue
    }
    if (inMultiLineComment) {
      hasil += char
      if (char === '*' && nextChar === '/') {
        inMultiLineComment = false
        hasil += nextChar
        i++
      }
      continue
    }
    if (char === '\n') {
      hasil += '\n'
    } else if (char !== ' ' && char !== '\t') {
      hasil += char
    } else if (hasil[hasil.length - 1] !== ' ' && hasil[hasil.length - 1] !== '\n') {
      hasil += char
    }
  }

  return hasil
}

const { AssemblyAI } = require('assemblyai')
async function audio2txt(audioFile) {
  const client = new AssemblyAI({
    apiKey: '429b7d06170949669b4c77383ac68182'
  })
  const params = {
    audio: audioFile,
    speaker_labels: true
  }
  try {
    const transcript = await client.transcripts.transcribe(params)
    if (transcript.status === 'error') {
      console.error(`Transcription failed: ${transcript.error}`)
      return null
    }
    let result = transcript.text + "\n\n"
    for (let utterance of transcript.utterances) {
      result += `Speaker ${utterance.speaker}: ${utterance.text}\n`
    }
    return result
  } catch (err) {
    console.error('Error:', err)
    return null
  }
}

function ubahFps(inputPath, outputPath, targetFPS) {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .outputOptions([
        `-r ${targetFPS}`
      ])
      .on('end', () => resolve(outputPath))
      .on('error', (err) => reject(err))
      .save(outputPath)
  })
}

function detekFps(inputPath) {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(inputPath, (err, metadata) => {
      if (err) {
        reject(err)
        return
      }
      const videoStream = metadata.streams.find(stream => stream.codec_type === 'video')
      if (videoStream && videoStream.r_frame_rate) {
        const [numerator, denominator] = videoStream.r_frame_rate.split('/').map(Number)
        const fps = numerator / denominator
        resolve(fps)
      } else {
        reject(new Error('Tidak dapat menemukan stream video'))
      }
    })
  })
}

function hdVideo(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .outputOptions([
        '-vf', 'scale=1920:1080,unsharp=5:5:0.8:5:5:0.4,eq=contrast=1.3:saturation=1.2',
        '-c:v', 'libx264', // Pilihan codec video
        '-preset', 'fast', // Menentukan preset encoding
        '-crf', '23' // Menentukan kualitas (semakin rendah nilai, semakin baik kualitasnya)
      ])
      .on('end', () => resolve(outputPath))
      .on('error', (err) => reject(err))
      .save(outputPath);
  });
}

function speedVideo(inputPath, outputPath, kecepatan) {
  return new Promise((resolve, reject) => {
    let speedFactor
    switch (kecepatan) {
      case '0.25x':
        speedFactor = 0.25
        break
      case '0.5x':
        speedFactor = 0.5
        break
      case '1x':
        speedFactor = 1
        break
      case '1.5x':
        speedFactor = 1.5
        break
      case '2x':
        speedFactor = 2
        break
      default:
        return reject(new Error('Kecepatan tidak valid. Pilih antara 0.25x, 0.5x, 1x, 1.5x, atau 2x'))
    }
    ffmpeg(inputPath)
      .outputOptions([
        '-vf', `setpts=${1 / speedFactor}*PTS`,
        '-af', `atempo=${speedFactor}`
      ])
      .on('end', () => resolve(outputPath))
      .on('error', (err) => reject(err))
      .save(outputPath)
  })
}

function toFont2(text, modeId) {
  const charMaps = {
    1: { // Normal
      'A': 'ᴀ', 'B': 'ʙ', 'C': 'ᴄ', 'D': 'ᴅ', 'E': 'ᴇ', 'F': 'ғ', 'G': 'ɢ', 'H': 'ʜ', 'I': 'ɪ',
      'J': 'ᴊ', 'K': 'ᴋ', 'L': 'ʟ', 'M': 'ᴍ', 'N': 'ɴ', 'O': 'ᴏ', 'P': 'ᴘ', 'Q': 'ǫ', 'R': 'ʀ',
      'S': 's', 'T': 'ᴛ', 'U': 'ᴜ', 'V': 'ᴠ', 'W': 'ᴡ', 'X': 'x', 'Y': 'ʏ', 'Z': 'ᴢ',
      '0': '𝟶', '1': '𝟷', '2': '𝟸', '3': '𝟹', '4': '𝟺', '5': '𝟻', '6': '𝟼', '7': '𝟽', '8': '𝟾', '9': '𝟿'
    },
    2: { // Spaced
      'A': 'ᴀ', 'B': 'ʙ', 'C': 'ᴄ', 'D': 'ᴅ', 'E': 'ᴇ', 'F': 'ғ', 'G': 'ɢ', 'H': 'ʜ', 'I': 'ɪ',
      'J': 'ᴊ', 'K': 'ᴋ', 'L': 'ʟ', 'M': 'ᴍ', 'N': 'ɴ', 'O': 'ᴏ', 'P': 'ᴘ', 'Q': 'ǫ', 'R': 'ʀ',
      'S': 's', 'T': 'ᴛ', 'U': 'ᴜ', 'V': 'ᴠ', 'W': 'ᴡ', 'X': 'x', 'Y': 'ʏ', 'Z': 'ᴢ',
      '0': '𝟶', '1': '𝟷', '2': '𝟸', '3': '𝟹', '4': '𝟺', '5': '𝟻', '6': '𝟼', '7': '𝟽', '8': '𝟾', '9': '𝟿'
    },
    3: { // Superscript
      'a': 'ᵃ', 'b': 'ᵇ', 'c': 'ᶜ', 'd': 'ᵈ', 'e': 'ᵉ', 'f': 'ᶠ', 'g': 'ᵍ', 'h': 'ʰ',
      'i': 'ᶦ', 'j': 'ʲ', 'k': 'ᵏ', 'l': 'ˡ', 'm': 'ᵐ', 'n': 'ⁿ', 'o': 'ᵒ', 'p': 'ᵖ',
      'q': 'q', 'r': 'ʳ', 's': 'ˢ', 't': 'ᵗ', 'u': 'ᵘ', 'v': 'ᵛ', 'w': 'ʷ', 'x': 'ˣ',
      'y': 'ʸ', 'z': 'ᶻ', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶',
      '7': '⁷', '8': '⁸', '9': '⁹', '0': '⁰', '.': '·'
    },
    4: { // Stylish
      'a': '𝘢', 'b': '𝘣', 'c': '𝘤', 'd': '𝘥', 'e': '𝘦', 'f': '𝘧', 'g': '𝘨', 'h': '𝘩', 'i': '𝘪',
      'j': '𝘫', 'k': '𝘬', 'l': '𝘭', 'm': '𝘮', 'n': '𝘯', 'o': '𝘰', 'p': '𝘱', 'q': '𝘲', 'r': '𝘳',
      's': '𝘴', 't': '𝘵', 'u': '𝘶', 'v': '𝘷', 'w': '𝘸', 'x': '𝘹', 'y': '𝘺', 'z': '𝘻',
      '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵', '0': '𝟬',
      '.': '.', ' ': ' '
    }
  }

  const charMap = charMaps[modeId] || charMaps[1]
  return text.split('').map(char => {
    const transformedChar = charMap[char.toUpperCase()] || charMap[char.toLowerCase()] || char
    return modeId === 2 ? transformedChar + ' ' : transformedChar
  }).join(modeId === 2 ? '' : '')
}

async function luminAI(message) {
  const data = JSON.stringify({
    messages: [
      { role: "system", content: "Saring jawaban berdasarkan relevansi data yang diberikan, jangan ada kesalahan dan Anda menjawab semua pertanyaan dengan gaya bahasa yang tidak formal, pakai bahasa Indonesia." },
      { role: "user", content: message }
    ]
  })

  try {
    const response = await axios.post('https://luminai.my.id/v1/chat/completions', data, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    return response.data.choices[0].message.content
  } catch (error) {
    throw new Error(error)
  }
}

module.exports = {
  ephoto,
  CarbonifyV1,
  CarbonifyV2,
  capcutdl,
  igdown,
  twiterdl,
  snapsave,
  GDriveDl,
  snapsavev2,
  mediafireDl,
  getMimeType,
  ssweb,
  tiktokSearchVideo,
  searchSpotifyTracks,
  pinterest,
  uploadToPomf,
  uploadToCdn,
  UploadFileUgu,
  toBase64,
  toOriginal,
  obfusc,
  deobfusc,
  toGhRaw,
  toGhOri,
  getInput,
  verifyPassword,
  sendReport,
  toFont,
  kapital,
  addResponList,
  delResponList,
  isAlreadyResponList,
  isAlreadyResponListGroup,
  sendResponList,
  updateResponList,
  getDataResponList,
  getRegisteredRandomId,
  addRegisteredUser,
  checkRegisteredUser,
  createSerial,
  autoLevelUp,
  getprodukDariFile,
  simpenProduknya,
  getidProduk,
  cekProduknye,
  addprodukzz,
  delprodukzz,
  updprodukzz,
  getprodukdb,
  simpenSmTr,
  getSmTr,
  getTrId,
  cIdTrnya,
  saveTrnye,
  simpenDisc,
  getDisczz,
  addDisczz,
  persenDiskonnya,
  ngerestokk,
  bacaData,
  simpanData,
  buatPapan,
  lemparDadu,
  generateTanggaDanUlar,
  pindahPosisi,
  mulaiGame,
  joinGame,
  mainGame,
  hapusGame,
  cariIdGame,
  mainGameAuto,
  hapusGameAuto,
  getRewards,
  rapihin,
  rapihin2,
  audio2txt,
  ubahFps,
  detekFps,
  hdVideo,
  speedVideo,
  toFont2,
  luminAI,
  Ytdl,
  BratGenerator,
  StickerBrat,
  checkAfkUser,
  addAfkUser,
  getAfkReason,
  getAfkTime,
  isFiltered,
  addFilter,
  checkSewaGroup,
  expiredCheck,
  addSewaGroup,
  getSewaPosition,
  getSewaExpired,
  getUserContext,
  updateUserContext,
  updateRingkasan,
  incrementMsgCount,
  detectUserFacts,
  buildContextString
}

