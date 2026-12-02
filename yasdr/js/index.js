/* ===== اسکریپت اصلی ===== */

// ---------- مقداردهی EmailJS ----------
emailjs.init({
    publicKey: "Mdh4LfeZ-sVuslfyq",
});

// ---------- ویدیو ----------
const clinicVideo = document.getElementById('clinicVideo');
const playBtn = document.getElementById('playBtn');

if (clinicVideo && playBtn) {
    playBtn.addEventListener('click', toggleVideo);
    clinicVideo.addEventListener('click', toggleVideo);
    clinicVideo.addEventListener('ended', () => {
        playBtn.classList.remove('hidden');
    });
}

function toggleVideo() {
    if (clinicVideo.paused) {
        clinicVideo.play();
        playBtn.classList.add('hidden');
    } else {
        clinicVideo.pause();
        playBtn.classList.remove('hidden');
    }
}

// ---------- اسکرول نرم ----------
function scrollToElement(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ---------- آمار نظرات ----------
const reviewsFill = document.getElementById('reviewsFill');
const reviewsStats = document.getElementById('reviewsStats');

if (reviewsFill && reviewsStats) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                reviewsFill.classList.add('animate');
            }
        });
    }, { threshold: 0.5 });

    observer.observe(reviewsStats);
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

// ---------- منوی همبرگری ----------
const menu_part = document.getElementById("right_menu");
const out_menu = document.getElementById("out_menu");
let r_l_move = false;

function move_menu() {
    r_l_move = !r_l_move;
    const width = window.innerWidth;

    if (width <= 470) {
        if (r_l_move) {
            menu_part.style.right = "-1px";
            out_menu.style.display = "block";
        } else {
            menu_part.style.right = "-60%";
            out_menu.style.display = "none";
        }
    } else if (width <= 580) {
        if (r_l_move) {
            menu_part.style.right = "-1px";
            out_menu.style.display = "block";
        } else {
            menu_part.style.right = "-55%";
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
        overlayDesc.textContent = 'برای مشاوره رایگان روی دکمه زیر کلیک کنید';
        overlayBtn.textContent = 'مشاوره رایگان';
        bookingPanel.style.right = '0';
        bookingPanel.style.opacity = '1';
        contactPanel.style.left = '25%';
        contactPanel.style.opacity = '0';
        overlay.style.right = '50%';
    }
}

overlayBtn.addEventListener('click', changeCallNobat);

// ---------- ستاره‌های نظر ----------
const stars = document.querySelectorAll('#starRating span');
const ratingInput = document.getElementById('reviewRating');

stars.forEach(star => {
    star.addEventListener('click', () => {
        const value = parseInt(star.dataset.value);
        ratingInput.value = value;

        stars.forEach(s => {
            if (parseInt(s.dataset.value) <= value) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
    });
});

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

// ---------- ثبت نظر (نسخه امن) ----------
const submitReview = document.getElementById('submitReview');

if (submitReview) {
    submitReview.addEventListener('click', function() {
        // 1. گرفتن مقادیر و پاک‌سازی‌شون
        const name = document.getElementById('reviewName').value.trim();
        const service = document.getElementById('reviewService').value;
        const rating = parseInt(ratingInput.value, 10);
        const text = document.getElementById('reviewText').value.trim();

        // 2. اعتبارسنجی دقیق‌تر
        if (!name || !service || !text || !rating || rating < 1 || rating > 5) {
            showAlert();
            return;
        }

        // 3. محدودیت طول (ضد سوءاستفاده)
        if (name.length > 50 || text.length > 500) {
            showAlert();
            return;
        }

        // 4. ساخت ستاره‌ها
        const starsDisplay = '★'.repeat(rating) + '☆'.repeat(5 - rating);

        // 5. ساخت المان‌ها به صورت امن با createElement
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-row';

        // ---- بخش ۱: کاربر ----
        const userBlock = document.createElement('div');
        userBlock.className = 'review-row__user';


        const userInfo = document.createElement('div');

        const nameEl = document.createElement('h3');
        nameEl.className = 'review-row__name';
        nameEl.textContent = name; // ← امن، نه innerHTML
        userInfo.appendChild(nameEl);

        const serviceEl = document.createElement('span');
        serviceEl.className = 'review-row__service';
        serviceEl.textContent = 'خدمت: ' + service;
        userInfo.appendChild(serviceEl);

        userBlock.appendChild(userInfo);
        reviewItem.appendChild(userBlock);

        // ---- بخش ۲: متن نظر ----
        const bodyBlock = document.createElement('div');
        bodyBlock.className = 'review-row__body';

        const textEl = document.createElement('p');
        textEl.className = 'review-row__text';
        textEl.textContent = text; // ← امن
        bodyBlock.appendChild(textEl);

        const starsEl = document.createElement('div');
        starsEl.className = 'review-row__stars';
        starsEl.textContent = starsDisplay;
        bodyBlock.appendChild(starsEl);

        reviewItem.appendChild(bodyBlock);

        // 6. اضافه کردن به لیست نظرات
        document.querySelector('.reviews').appendChild(reviewItem);

        // 7. پیام موفقیت
        showSuccess('نظر شما با موفقیت ثبت شد');

        // 8. پاک کردن فرم
        document.getElementById('addReview').style.display = "none"
    });
}

// ---------- ارسال فرم رزرو ----------
const bookingForm = document.getElementById('bookingForm');
let invalidTimer;

if (bookingForm) {
    // وقتی HTML validation رد کنه → alert سفارشی هم نشون بده
    bookingForm.addEventListener('invalid', function() {
        clearTimeout(invalidTimer);
        invalidTimer = setTimeout(showAlert, 20);
    }, true);

    // وقتی HTML validation پاس شد → ایمیل بفرست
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

// ---------- دکمه‌های بنر ----------
const servicesBtn = document.getElementById('servicesBtn');
const aboutBtn = document.getElementById('aboutBtn');

if (servicesBtn) {
    servicesBtn.addEventListener('click', () => {
        scrollToElement('clinicServices');
    });
}

if (aboutBtn) {
    aboutBtn.addEventListener('click', () => {
        scrollToElement('aboutClinic');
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

// ---------- انیمیشن ظاهر شدن بخش‌ها ----------
const fadeElements = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.05
});

fadeElements.forEach(el => fadeObserver.observe(el));