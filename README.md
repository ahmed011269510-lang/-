# طريقة التشغيل (محتاج Node.js)

1. اعمل المشروع، واختار له اسم لما يسألك (مثلا new-year):

       npx shadcn@latest init -t vite

2. ادخل الفولدر وضيف مكونات Magic UI:

       cd new-year
       npx shadcn@latest add @magicui/blur-fade @magicui/confetti @magicui/particles @magicui/shimmer-button @magicui/shine-border @magicui/sparkles-text @magicui/text-animate

3. انسخ من الملف المضغوط index.html و فولدر src فوق اللي في المشروع (وافق على الاستبدال).
4. حط photo1.jpg لحد photo5.jpg و c1.mp3 في فولدر public.
5. شغّل:

       npm run dev
