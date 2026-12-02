/* ===== اسکریپت صفحه خدمات ===== */

// ---------- مقداردهی EmailJS ----------
emailjs.init({
    publicKey: "Mdh4LfeZ-sVuslfyq",
});

// ---------- منوی همبرگری ----------
const menu_part = document.getElementById("right_menu");
const out_menu = document.getElementById("out_menu");
let r_l_move = false;

function move_menu() {
    r_l_move = !r_l_move;
    const width = window.innerWidth;

    if (width <= 300) {
        if (r_l_move) {
            menu_part.style.right = "-1px";
            out_menu.style.display = "block";
        } else {
            menu_part.style.right = "-70%";
            out_menu.style.display = "none";
        }
    } else if (width <= 490) {
        if (r_l_move) {
            menu_part.style.right = "-1px";
            out_menu.style.display = "block";
        } else {
            menu_part.style.right = "-60%";
            out_menu.style.display = "none";
        }
    } else {
        if (r_l_move) {
            menu_part.style.right = "-1px";
            out_menu.style.display = "block";
        } else {
            menu_part.style.right = "-40%";
            out_menu.style.display = "none";
        }
    }
}

// ---------- سوالات متداول ----------
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach(i => i.classList.remove('active'));

        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ---------- کپی شماره تماس ----------
function copyPhoneNumber(event) {
    if (event) event.preventDefault();

    const phoneNumber = '09115800941';
    const phoneLink = document.querySelector('.contact-card__phone');
    if (!phoneLink) return;

    const originalText = phoneLink.textContent;   // ← این خط رو برگردون

    navigator.clipboard.writeText(phoneNumber)
        .then(() => {
            phoneLink.textContent = 'کپی شد';       // ← این هم نیست الان
            setTimeout(() => {
                phoneLink.textContent = originalText;
            }, 1500);
        })
        .catch(() => {
            alert('کپی نشد، لطفاً شماره را دستی کپی کنید.');
        });
}

// ---------- کپی آیدی اینستاگرام ----------
const instagramBtn = document.getElementById('instagramBtn');

if (instagramBtn) {
    instagramBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const text = document.querySelector('.social-text').textContent;

        navigator.clipboard.writeText(text)
            .then(() => {
                const copyElement = document.querySelector('.copy');
                copyElement.style.opacity = '1';

                setTimeout(() => {
                    copyElement.style.opacity = '0';
                }, 2000);
            })
            .catch(() => {
                alert('کپی نشد');
            });
    });
}

// ---------- نمایش پیام خطا ----------
function showAlert() {
    const alertBox = document.getElementById('alertBox');
    const alertBar = document.getElementById('alertBar');

    if (!alertBox || !alertBar) return;

    alertBox.style.top = '80px';
    alertBar.classList.add('line-bar');
    alertBar.style.animation = 'none';
    void alertBar.offsetWidth;
    alertBar.style.animation = 'alertProgress 3s linear forwards';

    setTimeout(() => {
        alertBox.style.top = '-80px';
    }, 3000);
}

// ---------- نمایش پیام موفقیت ----------
function showSuccess(customMessage) {
    const successBox = document.getElementById('successBox');
    const successBar = document.getElementById('successBar');
    const callOp = document.getElementById('callOp');

    if (!successBox || !successBar) return;

    if (customMessage && callOp) {
        callOp.textContent = customMessage;
    }

    successBox.classList.add('show');
    successBar.style.animation = 'none';
    void successBar.offsetWidth;
    successBar.style.animation = 'successProgress 3s linear forwards';

    setTimeout(() => {
        successBox.classList.remove('show');
    }, 3000);
}

// ---------- تابع ارسال ایمیل ----------
function sendBookingEmail(name, phone, service, date) {
    const params = {
        name: name,
        phone: phone,
        service: service,
        date: date
    };

    return emailjs.send("service_jui42vd", "template_3n7e0rk", params);
}

// ---------- ارسال فرم رزرو ----------
const bookingForm = document.getElementById('bookingForm');
let invalidTimer;

if (bookingForm) {
    bookingForm.addEventListener('invalid', function() {
        clearTimeout(invalidTimer);
        invalidTimer = setTimeout(showAlert, 20);
    }, true);

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phoneNumber').value;
        const service = document.getElementById('serviceSelect').value;
        const visitDate = document.getElementById('visitDate').value.trim();

        sendBookingEmail(fullName, phone, service, visitDate)
            .then(() => {
                showSuccess('همکاران ما در اسرع وقت با شما تماس خواهند گرفت.');
                document.getElementById('fullName').value = '';
                document.getElementById('phoneNumber').value = '';
                document.getElementById('serviceSelect').value = '';
                document.getElementById('visitDate').value = '';
            })
            .catch((error) => {
                console.error('خطا در ارسال ایمیل:', error);
                showAlert();
            });
    });
}
// ---------- جابجایی رزرو و تماس ----------
const bookingPanel = document.getElementById('bookingPanel');
const contactPanel = document.getElementById('contactPanel');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayDesc = document.getElementById('overlayDesc');
const overlayBtn = document.getElementById('overlayBtn');
let isBooking = false;

function changeCallNobat() {
    isBooking = !isBooking;

    if (isBooking) {
        bookingPanel.style.zIndex = '-5';
        contactPanel.style.zIndex = '5';
        overlayTitle.textContent = 'تماس با ما';
        overlayDesc.textContent = 'برای رزرو نوبت روی دکمه زیر کلیک کنید';
        overlayBtn.textContent = 'رزرو نوبت';
        contactPanel.style.left = '0';
        contactPanel.style.opacity = '1';
        bookingPanel.style.right = '25%';
        bookingPanel.style.opacity = '0';
        overlay.style.right = '0';
    } else {
        bookingPanel.style.zIndex = '5';
        contactPanel.style.zIndex = '-5';
        overlayTitle.textContent = 'رزرو نوبت';
        overlayDesc.textContent = '✨ برای مشاوره رایگان روی دکمه زیر کلیک کنید';
        overlayBtn.textContent = 'مشاوره رایگان';
        bookingPanel.style.right = '0';
        bookingPanel.style.opacity = '1';
        contactPanel.style.left = '25%';
        contactPanel.style.opacity = '0';
        overlay.style.right = '50%';
    }
}

overlayBtn.addEventListener('click', changeCallNobat);