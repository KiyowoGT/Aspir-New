import '../settings/settings.js'
import qrcode from 'qrcode'
import { load as cheerio } from 'cheerio'
import moment from 'moment-timezone'
import fetch from 'node-fetch'
import fs from 'fs'

class Saweria {
   constructor(user_id) {
      this.user_id = user_id;
      this.baseUrl = 'https://saweria.co';
      this.apiUrl = 'https://backend.saweria.co';
   }

   async login(email, password) {
      try {
         const response = await fetch(`${this.apiUrl}/auth/login`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               email,
               password
            }),
         });

         const { data } = await response.json();

         if (!data || !data.id) {
            return {
               creator: 'Saweria',
               status: false,
               msg: 'Failed to login'
            };
         }

         return {
            creator: 'Saweria',
            status: true,
            data: {
               user_id: data.id
            }
         };
      } catch (error) {
         console.log(error);
         return {
            creator: 'Saweria',
            status: false,
            msg: error.message
         };
      }
   }

   async createPayment(amount, msg = 'Order') {
      try {
         if (!this.user_id) {
            return {
               creator: 'Saweria',
               status: false,
               msg: 'USER ID NOT FOUND'
            };
         }

         const response = await fetch(`${this.apiUrl}/donations/${this.user_id}`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               agree: true,
               amount: Number(amount),
               customer_info: {
                  first_name: sw.username,
                  email: sw.email,
                  phone: '',
               },
               message: msg,
               notUnderAge: true,
               payment_type: 'qris',
               vote: ''
            }),
         });

         const { data } = await response.json();

         if (!data || !data.id) {
            return {
               creator: 'Saweria',
               status: false,
               msg: 'Failed to create payment'
            };
         }

         const qr_string = data.qr_string;
         const qr_image = await qrcode.toDataURL(qr_string, {
            scale: 8
         });

         return {
            creator: 'Saweria',
            status: true,
            data: {
               ...data,
               expired_at: moment(data.created_at).add(10, 'minutes').format('DD/MM/YYYY HH:mm:ss'),
               receipt: `${this.baseUrl}/qris/${data.id}`,
               url: `${this.baseUrl}/qris/${data.id}`,
               qr_image: qr_image
            }
         };
      } catch (error) {
         console.log(error);
         return {
            creator: 'Saweria',
            status: false,
            msg: error.message
         };
      }
   }

   async checkPayment(id) {
      try {
         if (!this.user_id) {
            return {
               creator: 'Saweria',
               status: false,
               msg: 'USER ID NOT FOUND'
            };
         }

         const response = await fetch(`${this.baseUrl}/receipt/${id}`, {
            method: 'GET',
            headers: {
               "Accept": "*/*"
            },
         });

         const text = await response.text();
         const $ = cheerio.load(text);
         const msg = $('h2.chakra-heading.css-14dtuui').text()

         if (!msg) {
            return {
               creator: 'Saweria',
               status: false,
               msg: 'Transaction not found or not completed. Please check again after completing payment.'
            };
         }

         const isPaymentSuccess = msg.toLowerCase().includes('success') || msg.toLowerCase().includes('completed');

         return {
            creator: 'Saweria',
            status: isPaymentSuccess,
            msg: msg.toUpperCase()
         };
      } catch (error) {
         console.log(error);
         return {
            creator: 'Saweria',
            status: false,
            msg: error.message
         };
      }
   }
}

export { Saweria }

// Note: __filename and require.cache are not available in ESM modules
// File watching in ESM requires a different approach
// For now, we'll skip this functionality since it's not compatible with ESM