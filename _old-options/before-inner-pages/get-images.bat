@echo off
rem Copies the school images from the current website into assets\img
cd /d "%~dp0"
if not exist assets\img mkdir assets\img
curl.exe -fL -o "assets\img\logo.png" "https://geetanjalipuppalaguda.com/wp-content/uploads/2021/03/OLYMPIAD-SCHOOL-puppalaguda-logo.png"
curl.exe -fL -o "assets\img\hero-1.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/01/slider-2.webp"
curl.exe -fL -o "assets\img\hero-2.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/slider-3.webp"
curl.exe -fL -o "assets\img\welcome.jpg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2021/03/about_image.jpg"
curl.exe -fL -o "assets\img\campus-building.jpg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/05/DSC_0032-scaled.jpg"
curl.exe -fL -o "assets\img\campus-preprimary.png" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/05/vlcsnap-2025-05-29-13h41m32s954.png"
curl.exe -fL -o "assets\img\campus-library.png" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/05/vlcsnap-2025-05-29-13h39m16s988.png"
curl.exe -fL -o "assets\img\campus-classroom-1.png" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/05/vlcsnap-2025-05-29-13h42m23s952.png"
curl.exe -fL -o "assets\img\campus-smart-classroom.png" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/05/vlcsnap-2025-05-29-13h40m17s936.png"
curl.exe -fL -o "assets\img\campus-classroom-2.png" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/05/vlcsnap-2025-05-29-13h40m03s361.png"
curl.exe -fL -o "assets\img\investiture.png" "https://geetanjalipuppalaguda.com/wp-content/uploads/2026/08/PUPPALAGUDA-Head-BOY-1.png"
curl.exe -fL -o "assets\img\admission-girl.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/admission-form-img.webp"
curl.exe -fL -o "assets\img\chairman.gif" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/CHAIRMAN-SIR-P.SREENIVAS-RAO-FOUNDER.gif"
curl.exe -fL -o "assets\img\director.jpg" "https://geetanjalipuppalaguda.com/wp-content/uploads/elementor/thumbs/sss-rs2lea5ca3dry9mknrj3vuybl7mbq4cfxo8kubcs4w.jpg"
curl.exe -fL -o "assets\img\principal.jpg" "https://geetanjalipuppalaguda.com/wp-content/uploads/elementor/thumbs/DSC_0318.JPG-1-scaled-rrgm9haydxb9j1kvja543e2h5zv412jeismu8m4fao.jpeg"
curl.exe -fL -o "assets\img\award-1.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/Achievements-1.webp"
curl.exe -fL -o "assets\img\award-2.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/Achievements-2.webp"
curl.exe -fL -o "assets\img\award-3.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/Achievements-3.webp"
curl.exe -fL -o "assets\img\painting.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/avtivities-1.webp"
curl.exe -fL -o "assets\img\dance.webp" "https://geetanjalipuppalaguda.com/wp-content/uploads/2025/02/avtivities-2.webp"
curl.exe -fL -o "assets\img\bus.jpeg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-07-13-at-10.46.37-AM.jpeg"
curl.exe -fL -o "assets\img\green-day.jpeg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-07-03-at-3.22.49-PM.jpeg"
curl.exe -fL -o "assets\img\skating.jpeg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-07-24-at-8.08.55-AM.jpeg"
curl.exe -fL -o "assets\img\parents.jpeg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-07-25-at-9.43.13-AM.jpeg"
curl.exe -fL -o "assets\img\friendship.jpeg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-01-at-1.28.00-PM.jpeg"
curl.exe -fL -o "assets\img\skater.jpeg" "https://geetanjalipuppalaguda.com/wp-content/uploads/2026/08/WhatsApp-Image-2026-07-17-at-2.05.32-PM.jpeg"
echo.
echo Finished. Check above for any errors.
pause
