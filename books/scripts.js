// --- Quiz Data (with translation) ---
const quizQuestions = [
    {
        question: {
            ar: 'من هو مؤلف كتاب "العادات الذرية"؟',
            en: 'Who is the author of "Atomic Habits"?'
        },
        options: [
            { ar: 'مارك مانسون', en: 'Mark Manson' },
            { ar: 'جيمس كلير', en: 'James Clear' },
            { ar: 'روبرت كيوساكي', en: 'Robert Kiyosaki' },
            { ar: 'نابليون هيل', en: 'Napoleon Hill' }
        ],
        answer: 1
    },
    {
        question: {
            ar: 'ما هو المجال الرئيسي لكتاب "الأب الغني والأب الفقير"؟',
            en: 'What is the main field of "Rich Dad Poor Dad"?'
        },
        options: [
            { ar: 'روايات', en: 'Novels' },
            { ar: 'تطوير الذات', en: 'Self Development' },
            { ar: 'أعمال', en: 'Business' },
            { ar: 'فلسفة', en: 'Philosophy' }
        ],
        answer: 2
    },
    {
        question: {
            ar: 'أي كتاب يناقش الاستقلال المالي والذكاء المالي؟',
            en: 'Which book discusses financial independence and financial intelligence?'
        },
        options: [
            { ar: 'العادات الذرية', en: 'Atomic Habits' },
            { ar: 'الأب الغني والأب الفقير', en: 'Rich Dad Poor Dad' },
            { ar: 'فن اللامبالاة', en: 'The Subtle Art of Not Giving a F*ck' },
            { ar: 'عالم صوفي', en: 'Sophie\'s World' }
        ],
        answer: 1
    },
    {
        question: {
            ar: 'من هو مؤلف رواية "1984"؟',
            en: 'Who is the author of the novel "1984"?'
        },
        options: [
            { ar: 'جورج أورويل', en: 'George Orwell' },
            { ar: 'جوستاين غاردر', en: 'Jostein Gaarder' },
            { ar: 'مارك مانسون', en: 'Mark Manson' },
            { ar: 'نابليون هيل', en: 'Napoleon Hill' }
        ],
        answer: 0
    }
];

// --- Quiz Logic ---
function renderQuiz() {
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    const quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    let current = 0;
    let score = 0;
    quizContainer.innerHTML = '';

    function showQuestion(idx) {
        const q = quizQuestions[idx];
        quizContainer.innerHTML = `
            <div class="quiz-q-card">
                <div class="quiz-q-text">${q.question[lang]}</div>
                <div class="quiz-options">
                    ${q.options.map((opt, i) => `<button class="quiz-option-btn" data-idx="${i}">${opt[lang]}</button>`).join('')}
                </div>
                <div class="quiz-progress">${lang === 'en' ? 'Question' : 'السؤال'} ${idx+1} / ${quizQuestions.length}</div>
                <div class="quiz-feedback" style="margin-top:0.7rem;"></div>
            </div>
        `;
        document.querySelectorAll('.quiz-option-btn').forEach(btn => {
            btn.onclick = function() {
                const selected = parseInt(this.getAttribute('data-idx'));
                const feedback = document.querySelector('.quiz-feedback');
                // Disable all buttons
                document.querySelectorAll('.quiz-option-btn').forEach(b => b.disabled = true);
                // Highlight correct and wrong answers
                document.querySelectorAll('.quiz-option-btn').forEach((b, i) => {
                    if (i === q.answer) {
                        b.style.background = '#2ecc71';
                        b.style.color = '#fff';
                    } else if (i === selected) {
                        b.style.background = '#e74c3c';
                        b.style.color = '#fff';
                    } else {
                        b.style.opacity = '0.7';
                    }
                });
                // Feedback message
                if (selected === q.answer) {
                    score++;
                    feedback.textContent = lang === 'en' ? 'Correct!' : 'إجابة صحيحة!';
                    feedback.style.color = '#2ecc71';
                } else {
                    feedback.textContent = lang === 'en' ? `Wrong! Correct answer: ${q.options[q.answer][lang]}` : `إجابة خاطئة! الإجابة الصحيحة: ${q.options[q.answer][lang]}`;
                    feedback.style.color = '#e74c3c';
                }
                // Next question after delay
                setTimeout(() => {
                    if (idx+1 < quizQuestions.length) {
                        showQuestion(idx+1);
                    } else {
                        showResult();
                    }
                }, 1200);
            };
        });
    }
    function showResult() {
        quizContainer.innerHTML = `<div class="quiz-result">
            <div class="quiz-score">${lang === 'en' ? 'Your Score:' : 'نتيجتك:'} ${score} / ${quizQuestions.length}</div>
            <button class="quiz-btn" id="retryQuizBtn">${lang === 'en' ? 'Try Again' : 'أعد المحاولة'}</button>
        </div>`;
        document.getElementById('retryQuizBtn').onclick = () => {
            score = 0; current = 0; showQuestion(0);
        };
    }
    showQuestion(current);
}

document.addEventListener('DOMContentLoaded', function() {
    const quizBtn = document.getElementById('startQuizBtn');
    if (quizBtn) {
        quizBtn.onclick = renderQuiz;
    }
    // Support language switch for quiz and Islamic books
    const langSwitcher = document.getElementById('langSwitcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('change', function() {
            // Reset quiz UI on language change
            document.getElementById('quizContainer').innerHTML = '';
            displayIslamicBooks();
        });
    }
});
// --- الترجمة (Translation) ---
const translations = {
    en: {
        logo: 'Ijazah',
        search_placeholder: 'Search...',
        hero_title: 'We are not the only ones, but we are the best',
        hero_subtitle: 'We shorten the distance and give you the essence of human thought in lines.',
        menu: 'Menu',
        home: 'Home',
        trending: 'Trending',
        favorites: 'Favorites',
        categories: 'Categories',
        all_books: 'All Books',
        self_dev: 'Self Development',
        business: 'Business',
        novels: 'Novels',
        night_mode: 'Night Mode',
        all: 'All',
        quotes: 'Timeless Quotes',
        toast_success: 'Operation successful',
        toast_copied: 'Copied!',
        footer: 'All rights reserved © 2023',
        quiz_title: 'Test Your Knowledge',
        quiz_desc: 'Test your knowledge about books and summaries in a fun way!',
        start_quiz: 'Start Quiz',
        islamic: 'Islamic Books',
    },
    ar: {
        logo: 'الإيجاز',
        search_placeholder: 'ابحث...',
        hero_title: 'لسنا الوحيدين، لكننا الأفضل',
        hero_subtitle: 'نختصر عليك المسافات، ونمنحك زبدة الفكر الإنساني في سطور.',
        menu: 'القائمة',
        home: 'الرئيسية',
        trending: 'الأكثر قراءة',
        favorites: 'مفضلتي',
        categories: 'التصنيفات',
        all_books: 'جميع الكتب',
        self_dev: 'تطوير الذات',
        business: 'أعمال',
        novels: 'روايات',
        night_mode: 'الوضع الليلي',
        all: 'الكل',
        quotes: 'مقتطفات خالدة',
        toast_success: 'تمت العملية بنجاح',
        toast_copied: 'تم النسخ!',
        footer: 'جميع الحقوق محفوظة © 2023',
        quiz_title: 'اختبر معلوماتك',
        quiz_desc: 'اختبر معلوماتك حول الكتب والملخصات بطريقة ممتعة!',
        start_quiz: 'ابدأ الاختبار',
        islamic: 'كتب إسلامية',
    }
};

function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.setAttribute('placeholder', t[key]);
    });
    // Toast update
    const toast = document.getElementById('toast');
    if (toast && t.toast_success) toast.textContent = t.toast_success;
}

document.addEventListener('DOMContentLoaded', function() {
    const langSwitcher = document.getElementById('langSwitcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('change', function() {
            setLanguage(this.value);
            // Optionally reload book/filter content in selected language
            displayBooks(booksData);
            displayTrending();
            displayQuotes();
            displayIslamicBooks();
        });
        // Set initial language
        setLanguage(langSwitcher.value);
    }
});
// --- البيانات الأساسية ---

const booksData = [
    // --- Islamic Books ---
    {
        id: 102,
        views: 5000,
        category: { ar: "إسلامية", en: "Islamic" },
        img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
        title: { ar: "رياض الصالحين", en: "Riyadh as-Salihin" },
        author: { ar: "الإمام النووي", en: "Imam Nawawi" },
        summary: {
            ar: "كتاب يجمع أحاديث نبوية شريفة في الأخلاق والآداب والفضائل، ويعد من أشهر كتب الحديث.",
            en: "A collection of authentic hadiths on ethics, manners, and virtues, and one of the most famous books of hadith."
        }
    },
    {
        id: 103,
        views: 4200,
        category: { ar: "إسلامية", en: "Islamic" },
        img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
        title: { ar: "سيرة ابن هشام", en: "Ibn Hisham's Biography of the Prophet" },
        author: { ar: "ابن هشام", en: "Ibn Hisham" },
        summary: {
            ar: "من أشهر كتب السيرة النبوية، يعرض حياة النبي محمد صلى الله عليه وسلم بالتفصيل.",
            en: "One of the most famous books on the Prophet's biography, detailing the life of Prophet Muhammad (peace be upon him)."
        }
    },
    // --- Existing Books ---
    {
        id: 1, views: 15000, category: { ar: "تطوير الذات", en: "Self Development" }, img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=400&q=80",
        title: { ar: "العادات الذرية", en: "Atomic Habits" },
        author: { ar: "جيمس كلير", en: "James Clear" },
        summary: {
            ar: "كتاب **العادات الذرية** يركز على فلسفة التحسين المستمر من خلال تغييرات صغيرة جدًا (ذرية). يوضح جيمس كلير أن التقدم الحقيقي لا يأتي من أهداف كبيرة ومشتتة، بل من بناء أنظمة (Systems) سليمة وعادات يومية لا تتطلب جهداً كبيراً. يقدم الكتاب أربعة قوانين أساسية لتغيير السلوك: اجعلها واضحة، اجعلها جذابة، اجعلها سهلة، واجعلها مُرضية. هو دليل عملي ومفصل لكيفية التخلص من العادات السيئة واكتساب عادات جديدة تدفعك نحو النمو الشخصي والمهني خطوة بخطوة.",
            en: "Atomic Habits focuses on the philosophy of continuous improvement through very small (atomic) changes. James Clear explains that real progress does not come from big, scattered goals, but from building sound systems and daily habits that do not require much effort. The book presents four fundamental laws of behavior change: make it obvious, make it attractive, make it easy, and make it satisfying. It is a practical and detailed guide on how to break bad habits and acquire new ones that drive you toward personal and professional growth step by step."
        }
    },
    {
        id: 2, views: 12400, category: { ar: "أعمال", en: "Business" }, img: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=400&q=80",
        title: { ar: "الأب الغني والأب الفقير", en: "Rich Dad Poor Dad" },
        author: { ar: "روبرت كيوساكي", en: "Robert Kiyosaki" },
        summary: {
            ar: "يعد **الأب الغني والأب الفقير** أحد أكثر الكتب تأثيرًا في مجال التثقيف المالي. يروي روبرت كيوساكي قصة نشأته بين 'أب فقير' (والده المتعلم الذي يعمل في الحكومة) و 'أب غني' (والد صديقه المليونير الذي لم يكمل تعليمه الثانوي). يقدم الكتاب دروسًا لا تُدرس في المدارس حول الاستقلال المالي، ويوضح الفرق بين الأصول (Assets) التي تدر المال والخصوم (Liabilities) التي تسحب المال. يشجع القارئ على تعلم كيف يجعل المال يعمل لأجله بدلاً من العمل من أجل المال، ويشدد على أهمية الذكاء المالي والاستثمار العقاري.",
            en: "Rich Dad Poor Dad is one of the most influential books in financial education. Robert Kiyosaki tells the story of growing up between a 'poor dad' (his educated father who worked in government) and a 'rich dad' (his friend’s millionaire father who never finished high school). The book offers lessons not taught in schools about financial independence, explains the difference between assets that generate money and liabilities that drain money, and encourages readers to learn how to make money work for them instead of working for money. It emphasizes the importance of financial intelligence and real estate investment."
        }
    },
    {
        id: 3, views: 5000, category: { ar: "روايات", en: "Novels" }, img: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=400&q=80",
        title: { ar: "1984", en: "1984" },
        author: { ar: "جورج أورويل", en: "George Orwell" },
        summary: {
            ar: "تعتبر رواية **1984** تحفة أدبية كلاسيكية في الأدب الديستوبي (المُتخيل البائس). تصف الرواية عالماً مستقبلياً تحكمه دولة شمولية بقيادة 'الأخ الأكبر' (Big Brother) الذي يراقب كل مواطن عبر شاشات المراقبة (Telescreens). تروي قصة وينستون سميث، الذي يعمل في وزارة الحقيقة، ومحاولته للتمرد فكريًا ضد النظام الذي يفرض 'تفكيرًا مزدوجًا' (Doublethink) ويسعى لتدمير اللغة والذاكرة التاريخية للسيطرة على الأفراد بشكل مطلق. الرواية تحذير خالد حول مخاطر الاستبداد وقمع الحرية الفردية.",
            en: "1984 is a classic masterpiece of dystopian literature. The novel describes a future world ruled by a totalitarian state led by 'Big Brother,' who monitors every citizen through telescreens. It tells the story of Winston Smith, who works at the Ministry of Truth and tries to rebel intellectually against a regime that enforces 'doublethink' and seeks to destroy language and historical memory to control individuals completely. The novel is an eternal warning about the dangers of tyranny and the suppression of individual freedom."
        }
    },
    {
        id: 4, views: 9800, category: { ar: "تطوير الذات", en: "Self Development" }, img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80",
        title: { ar: "فن اللامبالاة", en: "The Subtle Art of Not Giving a F*ck" },
        author: { ar: "مارك مانسون", en: "Mark Manson" },
        summary: {
            ar: "**فن اللامبالاة: لعيش حياة تخالف المألوف** يمثل خروجًا عن كتب التنمية الذاتية التقليدية. يجادل مارك مانسون بأن السعادة ليست هدفًا يمكن السعي إليه مباشرة، بل هي نتيجة لحل المشكلات الصحيحة وتحمل المسؤولية عن الخيارات الصعبة. يشجع الكتاب على التوقف عن الاهتمام بكل شيء، وتوجيه الطاقة فقط نحو القيم والأولويات التي تهمنا حقًا. يقدم مانسون رؤية صريحة وواقعية، مؤكداً أن قبول الفشل والعيش في صراع مع الحياة هو ما يمنح الحياة معناها الحقيقي.",
            en: "The Subtle Art of Not Giving a F*ck is a departure from traditional self-help books. Mark Manson argues that happiness is not a goal to be pursued directly, but a result of solving the right problems and taking responsibility for tough choices. The book encourages readers to stop caring about everything and focus energy only on values and priorities that truly matter. Manson offers a candid and realistic view, emphasizing that accepting failure and living in conflict with life is what gives life its true meaning."
        }
    },
    {
        id: 5, views: 3200, category: { ar: "فلسفة", en: "Philosophy" }, img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80",
        title: { ar: "عالم صوفي", en: "Sophie's World" },
        author: { ar: "جوستاين غاردر", en: "Jostein Gaarder" },
        summary: {
            ar: "**عالم صوفي** هي رواية فلسفية تحولت إلى مدخل عالمي لتاريخ الفلسفة الغربية. تبدأ الرواية بوصول رسائل غامضة إلى مراهقة نرويجية تدعى صوفي أموندسن، تحمل أسئلة وجودية بسيطة مثل 'من أنت؟'. ومع تطور الأحداث، تأخذ الرسائل صوفي والقارئ في رحلة عبر تاريخ الفلسفة، بدءًا من الفلاسفة الإغريق ما قبل سقراط وصولاً إلى الوجوديين المعاصرين. الرواية تدمج ببراعة بين السرد المثير والشرح المنهجي للأفكار الفلسفية المعقدة، مما يجعلها تجربة تعليمية ممتعة ومبسطة.",
            en: "Sophie's World is a philosophical novel that became a global introduction to the history of Western philosophy. The story begins with mysterious letters sent to a Norwegian teenager named Sophie Amundsen, containing simple existential questions like 'Who are you?'. As the story unfolds, the letters take Sophie and the reader on a journey through the history of philosophy, from the pre-Socratic Greek philosophers to modern existentialists. The novel skillfully blends exciting storytelling with systematic explanation of complex philosophical ideas, making it an enjoyable and simplified educational experience."
        }
    },
    {
        id: 6, views: 18000, category: { ar: "أعمال", en: "Business" }, img: "https://images.unsplash.com/photo-1671774637925-c11dd0051b60?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGhpbmslMjBhbmQlMjBncm93JTIwcmljaHxlbnwwfHwwfHx8MA%3D%3D",
        title: { ar: "فكر وازدد ثراءً", en: "Think and Grow Rich" },
        author: { ar: "نابليون هيل", en: "Napoleon Hill" },
        summary: {
            ar: "كتاب **فكر وازدد ثراءً (Think and Grow Rich)** لنابليون هيل هو نتاج لأكثر من عشرين عاماً من البحث ودراسة لأكثر من 500 رجل ناجح، بناءً على طلب من رجل الأعمال الشهير أندرو كارنيجي. يشرح هيل الخطوات العملية والذهنية للنجاح المالي والشخصي من خلال 13 مبدأ أساسياً، تبدأ بـ 'الرغبة' وتمر بـ 'الإيمان' و 'المعرفة المتخصصة' و 'الخيال'. يؤكد الكتاب أن تحقيق الثراء لا يتطلب فقط العمل الجاد، بل يتطلب قبل كل شيء التحول في التفكير وتطوير خطة عمل واضحة وثابتة.",
            en: "Think and Grow Rich by Napoleon Hill is the result of more than twenty years of research and study of over 500 successful men, commissioned by the famous businessman Andrew Carnegie. Hill explains the practical and mental steps to financial and personal success through 13 basic principles, starting with 'desire' and moving through 'faith', 'specialized knowledge', and 'imagination'. The book asserts that achieving wealth requires not only hard work, but above all a shift in thinking and the development of a clear and steady action plan."
        }
    }
];

const quotesData = [
    {
        text: {
            ar: "أنت لا ترقى إلى مستوى أهدافك، بل تهبط إلى مستوى أنظمتك.",
            en: "You do not rise to the level of your goals, you fall to the level of your systems."
        },
        author: { ar: "جيمس كلير", en: "James Clear" }
    },
    {
        text: {
            ar: "الأغنياء لا يعملون من أجل المال، المال يعمل من أجلهم.",
            en: "The rich don’t work for money, money works for them."
        },
        author: { ar: "روبرت كيوساكي", en: "Robert Kiyosaki" }
    },
    {
        text: {
            ar: "الحرية هي حرية القول بأن اثنين زائد اثنين يساوي أربعة.",
            en: "Freedom is the freedom to say that two plus two make four."
        },
        author: { ar: "جورج أورويل", en: "George Orwell" }
    }
];

// --- عناصر DOM الأساسية ---
const container = document.getElementById('booksContainer');
const trendingContainer = document.getElementById('trendingContainer');
const quotesContainer = document.getElementById('quotesContainer');
const modal = document.getElementById('modal');

// --- 1. منطق المفضلة (Local Storage) ---
let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        showToast("تمت الإزالة من المفضلة");
    } else {
        favorites.push(id);
        showToast("تمت الإضافة للمفضلة ❤️");
    }
    localStorage.setItem('myFavorites', JSON.stringify(favorites));
    
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    applyFilter(activeFilter);
}

// --- 2. منطق وقت القراءة ---
function calculateReadingTime(text) {
    const wpm = 200; // Words per minute
    const words = text.trim().split(/\s+/).length;
    const time = Math.ceil(words / wpm);
    return time;
}

// --- 3. عرض الكتب (Render) ---
function displayBooks(books) {
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    container.innerHTML = '';
    // Exclude Islamic books from main grid
    const filteredBooks = books.filter(book => book.category && book.category.ar !== 'إسلامية' && book.category.en !== 'Islamic');
    const noResults = lang === 'en' ? 'No results found.' : 'لا توجد نتائج.';
    if (filteredBooks.length === 0) {
        container.innerHTML = `<p style="grid-column:1/-1;text-align:center;">${noResults}</p>`;
        return;
    }
    filteredBooks.forEach(book => {
        const isFav = favorites.includes(book.id);
        const title = book.title[lang];
        const author = book.author[lang];
        const category = book.category[lang];
        const summary = book.summary[lang];
        const shortSummary = summary.substring(0, 150) + (summary.length > 150 ? '...' : '');
        const readTime = calculateReadingTime(summary);
        const readLabel = lang === 'en' ? 'Read Summary' : 'اقرأ الملخص';
        const minLabel = lang === 'en' ? 'min' : 'دقيقة';
        const shareUrl = encodeURIComponent(window.location.origin + '/summaries.html#book' + book.id);
        const shareText = encodeURIComponent(`${title} - ${shortSummary}`);
        const div = document.createElement('article');
        div.className = 'book-card';
        div.innerHTML = `
            <div class="book-img" style="background: url('${book.img}') center/cover; position:relative;">
                <img src="${book.img}" alt="${title}" style="opacity:0;width:0;height:0;">
                <span class="category-tag">${category}</span>
                <div class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${book.id})">
                    <i class="fas fa-heart"></i>
                </div>
            </div>
            <div class="book-info">
                <h3 class="book-title">${title}</h3>
                <div class="book-meta">
                    <span><i class="fas fa-user"></i> ${author}</span>
                    <span><i class="fas fa-clock"></i> ${readTime} ${minLabel}</span>
                </div>
                <p class="book-desc">${shortSummary}</p>
                <a class="read-btn" href="summaries.html#book${book.id}">${readLabel}</a>
                <div class="share-buttons" style="margin-top:0.7rem; display:flex; gap:10px;">
                    <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareText}" target="_blank" title="Facebook" style="color:#1877f2;"><i class="fab fa-facebook-square"></i></a>
                    <a href="https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}" target="_blank" title="Twitter" style="color:#1da1f2;"><i class="fab fa-twitter-square"></i></a>
                    <a href="https://wa.me/?text=${shareText}%20${shareUrl}" target="_blank" title="WhatsApp" style="color:#25d366;"><i class="fab fa-whatsapp-square"></i></a>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// --- 4. إشعارات Toast ---
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// --- 5. عرض الكتب الأكثر قراءة ---
function displayTrending() {
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    const trendingBooks = [...booksData].sort((a, b) => b.views - a.views).slice(0, 4);
    const tContainer = document.getElementById('trendingContainer');
    tContainer.innerHTML = '';
    trendingBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'trend-card';
        card.onclick = () => openSummary(book.id);
        card.innerHTML = `
            <img src="${book.img}" class="trend-img" alt="${book.title[lang]}">
            <div class="trend-info">
                <h4>${book.title[lang]}</h4>
                <span>${book.author[lang]}</span>
                <div class="views-badge"><i class="fas fa-eye"></i> ${book.views}</div>
            </div>
        `;
        tContainer.appendChild(card);
    });
}

// --- 6. عرض المقتطفات ---
function displayQuotes() {
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    const qContainer = document.getElementById('quotesContainer');
    qContainer.innerHTML = '';
    quotesData.forEach(quote => {
        const card = document.createElement('div');
        card.className = 'quote-card';
        card.innerHTML = `
            <i class="fas fa-quote-left" style="font-size:2rem;opacity:0.3;"></i>
            <div class="quote-text">"${quote.text[lang]}"</div>
            <div class="quote-footer">
                <span>- ${quote.author[lang]}</span>
                <button class="copy-btn" onclick="copyText('${quote.text[lang]}')"><i class="fas fa-copy"></i></button>
            </div>
        `;
        qContainer.appendChild(card);
    });
}

function copyText(text) {
    navigator.clipboard.writeText(text);
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    const msg = translations[lang]?.toast_copied || (lang === 'en' ? 'Copied!' : 'تم النسخ!');
    showToast(msg);
}

// --- 7. منطق النافذة المنبثقة (المؤقت) ---
window.openSummary = function(id) {
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    const book = booksData.find(b => b.id === id);
    if (book) {
        document.getElementById('modalTitle').innerText = book.title[lang];
        const byLabel = lang === 'en' ? 'By:' : 'بقلم:';
        document.getElementById('modalAuthor').innerText = `${byLabel} ${book.author[lang]}`;
        document.getElementById('modalText').innerText = book.summary[lang];
        modal.classList.add('open');
    }
};

document.getElementById('closeModal').addEventListener('click', () => {
    modal.classList.remove('open');
});

// --- 8. منطق القائمة الجانبية (Sidebar) ---
const burgerBtn = document.getElementById('burgerBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');

function openMenu() { sidebar.classList.add('active'); overlay.classList.add('active'); }
function closeMenu() { sidebar.classList.remove('active'); overlay.classList.remove('active'); }

burgerBtn.addEventListener('click', openMenu);
document.getElementById('closeSidebar').addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

// --- 9. منطق التصفية (Filtering) ---
window.applyFilter = function(filterType) {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(b => {
        b.classList.remove('active');
        if(b.dataset.filter === filterType) b.classList.add('active');
    });

    let filteredBooks = [];
    if(filterType === 'favorites') {
        filteredBooks = booksData.filter(b => favorites.includes(b.id));
    } else if(filterType === 'all') {
        filteredBooks = booksData;
    } else {
        filteredBooks = booksData.filter(b => {
            if (!b.category) return false;
            return b.category.ar === filterType || b.category.en === filterType;
        });
    }
    displayBooks(filteredBooks);
}

window.applySideFilter = function(filterType) {
    applyFilter(filterType);
    closeMenu();
    window.scrollTo({top: 800, behavior:'smooth'});
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter);
    });
});

// --- 10. منطق البحث (Search) ---
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    let booksToSearch = booksData;

    if (activeFilter === 'favorites') {
        booksToSearch = booksToSearch.filter(b => favorites.includes(b.id));
        // Exclude Islamic books from favorites search
        booksToSearch = booksToSearch.filter(book => book.category && book.category.ar !== 'إسلامية' && book.category.en !== 'Islamic');
    } else if (activeFilter === 'all') {
        // Exclude Islamic books from main search
        booksToSearch = booksToSearch.filter(book => book.category && book.category.ar !== 'إسلامية' && book.category.en !== 'Islamic');
    } else if (activeFilter === 'إسلامية' || activeFilter === 'Islamic') {
        // Only Islamic books
        booksToSearch = booksToSearch.filter(book => book.category && (book.category.ar === 'إسلامية' || book.category.en === 'Islamic'));
    } else {
        // Other categories
        booksToSearch = booksToSearch.filter(b => {
            if (!b.category) return false;
            return b.category.ar === activeFilter || b.category.en === activeFilter;
        });
    }

    const searchResults = booksToSearch.filter(b => {
        const title = b.title && (b.title[lang] || b.title.ar || b.title.en) ? (b.title[lang] || b.title.ar || b.title.en) : '';
        const author = b.author && (b.author[lang] || b.author.ar || b.author.en) ? (b.author[lang] || b.author.ar || b.author.en) : '';
        return title.toLowerCase().includes(term) || author.toLowerCase().includes(term);
    });
    displayBooks(searchResults);
});

// --- 11. منطق الوضع الليلي (Theme) ---
const themeToggleBtn = document.getElementById('sidebarThemeToggle');
const themeIcon = themeToggleBtn.querySelector('i');
const themeText = themeToggleBtn.querySelector('span');
const isDarkMode = localStorage.getItem('darkMode') === 'enabled';

function updateThemeUI(isDark) {
    if (isDark) {
        document.body.classList.add('dark-mode');
        themeIcon.className = 'fas fa-sun';
        themeText.innerText = 'الوضع النهاري';
    } else {
        document.body.classList.remove('dark-mode');
        themeIcon.className = 'fas fa-moon';
        themeText.innerText = 'الوضع الليلي';
    }
}

updateThemeUI(isDarkMode);

themeToggleBtn.addEventListener('click', () => {
    const isCurrentlyDark = document.body.classList.contains('dark-mode');
    
    updateThemeUI(!isCurrentlyDark);

    if (!isCurrentlyDark) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
});

// --- 12. التهيئة (Initialization) ---
displayTrending();
displayQuotes();
displayBooks(booksData);
displayIslamicBooks();

// --- Islamic Books Section Render ---
function displayIslamicBooks() {
    const lang = document.getElementById('langSwitcher')?.value || 'ar';
    const islamicContainer = document.getElementById('islamicBooksContainer');
    if (!islamicContainer) return;
    const islamicBooks = booksData.filter(b => b.category && (b.category.ar === 'إسلامية' || b.category.en === 'Islamic'));
    islamicContainer.innerHTML = '';
    if (islamicBooks.length === 0) {
        islamicContainer.innerHTML = `<p style="grid-column:1/-1;text-align:center;">${lang === 'en' ? 'No Islamic books found.' : 'لا توجد كتب إسلامية.'}</p>`;
        return;
    }
    islamicBooks.forEach(book => {
        const title = book.title[lang];
        const author = book.author[lang];
        const summary = book.summary[lang];
        const shortSummary = summary.substring(0, 150) + (summary.length > 150 ? '...' : '');
        const div = document.createElement('article');
        div.className = 'book-card';
        div.innerHTML = `
            <div class="book-img" style="background: url('${book.img}') center/cover; position:relative;">
                <img src="${book.img}" alt="${title}" style="opacity:0;width:0;height:0;">
                <span class="category-tag">${book.category[lang]}</span>
            </div>
            <div class="book-info">
                <h3 class="book-title">${title}</h3>
                <div class="book-meta">
                    <span><i class="fas fa-user"></i> ${author}</span>
                </div>
                <p class="book-desc">${shortSummary}</p>
            </div>
        `;
        islamicContainer.appendChild(div);
    });
}