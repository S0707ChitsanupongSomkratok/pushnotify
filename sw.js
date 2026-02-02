// sw.js - ไฟล์นี้ปล่อยว่างไว้หรือใส่คอมเมนต์ไว้ก็ได้ 
// แต่ต้องมีไฟล์นี้อยู่ในโฟลเดอร์เดียวกับ index.html
self.addEventListener('push', function (event) {
    console.log('Push received');
});
