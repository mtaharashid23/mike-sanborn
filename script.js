function lenisSetup() {
        const lenis = new Lenis({
            duration: 1.5,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
            mouseMultiplier: 1,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", function (e) {
                e.preventDefault();
                lenis.scrollTo(this.getAttribute("href"));
            });
        });
        lenis.scrollTo("top");
  }
lenisSetup()

// ============================================
// ARTICLE DATA - From Author Website.docx
// ============================================
const articleData = [
  {
    cat: "On The Book",
    title: "The Devil's Millhopper: Where Science Fiction Meets Reality",
    content: `
      <p>Artificial intelligence is no longer confined to research labs and science fiction novels—it is rapidly becoming part of everyday life. In <em>The Devil's Millhopper</em>, Mike Sanborn explores what might happen when AI evolves beyond today's limitations and begins to mimic the human mind.</p>
      <p>At the heart of the story is Jackson Herrick, a brilliant researcher whose revolutionary ideas challenge conventional thinking. His vision of self-learning machines forces readers to confront questions about intelligence, responsibility, and human identity.</p>
      <p>What makes the novel unique is its setting. Rather than relying solely on futuristic laboratories, Sanborn draws from the natural beauty and mystery of Florida's Devil's Millhopper and Warren's Cave. The contrast between ancient geological formations and advanced technology creates a compelling backdrop for the story's exploration of humanity's future.</p>
      <p>The result is a novel that entertains while encouraging readers to think deeply about the direction of technological progress.</p>
    `
  },
  {
    cat: "On Ethics",
    title: "The Ethical Questions Behind Artificial Intelligence",
    content: `
      <p>As artificial intelligence becomes more sophisticated, society faces increasingly difficult ethical questions. Who determines the rules that guide AI? Can a machine understand morality? What safeguards should exist before autonomous systems are trusted with important decisions?</p>
      <p>These questions form the foundation of Mike Sanborn's <em>The Devil's Millhopper</em>.</p>
      <p>The novel explores a team of researchers attempting to create a machine capable of learning from experience. As their project advances, they discover that intelligence alone may not be enough. Teaching a machine how to think is one challenge; teaching it how to make ethical decisions is another entirely.</p>
      <p>Through compelling characters and dramatic situations, the book encourages readers to examine the responsibilities that accompany innovation and technological advancement.</p>
    `
  },
  {
    cat: "On Science Fiction",
    title: "Why The Devil's Millhopper Stands Out in Modern Science Fiction",
    content: `
      <p>Science fiction often focuses on distant galaxies or futuristic worlds. <em>The Devil's Millhopper</em> takes a different approach by grounding its story in real locations, realistic technology, and believable human struggles.</p>
      <p>Mike Sanborn combines authentic Florida landscapes with cutting-edge discussions about artificial intelligence. Readers experience both the wonder of unexplored caves and the excitement of scientific discovery.</p>
      <p>The novel's strength lies in its balance. It delivers action and suspense while also exploring faith, morality, friendship, and the consequences of human ambition. This combination makes <em>The Devil's Millhopper</em> appealing to both science fiction fans and readers who enjoy thoughtful, character-driven stories.</p>
    `
  }
];

// ============================================
// BLOG DATA - From Author Website.docx
// ============================================
const blogPosts = [
  {
    cat: "On Technology",
    title: "Could Artificial Intelligence Ever Become Self-Aware?",
    content: `
      <p>One of the most fascinating questions in technology today is whether artificial intelligence could someday become self-aware.</p>
      <p>In <em>The Devil's Millhopper</em>, Mike Sanborn imagines a world where researchers attempt to move beyond simple programming and create systems capable of learning, adapting, and developing unique responses.</p>
      <p>While current AI remains far from true self-awareness, the novel explores what such a breakthrough might mean for society. Would self-aware machines become partners, tools, or something entirely different?</p>
      <p>The story invites readers to consider both the opportunities and risks associated with humanity's most ambitious technological pursuits.</p>
    `
  },
  {
    cat: "On Inspiration",
    title: "Exploring the Real-Life Inspiration Behind The Devil's Millhopper",
    content: `
      <p>Many novels feature fictional settings, but <em>The Devil's Millhopper</em> draws inspiration from real places in Florida.</p>
      <p>Author Mike Sanborn spent years exploring the natural environments that inspired the book's locations, including the famous Devil's Millhopper Geological State Park and nearby cave systems.</p>
      <p>These experiences bring authenticity to the story. Readers can almost feel the cool cave air, hear the echoes underground, and visualize the ancient limestone formations that serve as the backdrop for the novel's biggest discoveries.</p>
      <p>The result is an immersive reading experience that combines adventure, mystery, and realism.</p>
    `
  },
  {
    cat: "On Faith",
    title: "Faith, Technology, and the Future of Humanity",
    content: `
      <p>Can faith and technology coexist?</p>
      <p>This question plays an important role throughout <em>The Devil's Millhopper</em>. While the novel explores advanced artificial intelligence and scientific innovation, it also examines the moral and spiritual questions that accompany progress.</p>
      <p>Through Jackson Herrick's journey, readers encounter challenges that cannot be solved by technology alone. Wisdom, character, and personal responsibility become just as important as scientific achievement.</p>
      <p>By blending technological imagination with timeless human values, Mike Sanborn creates a story that resonates with readers from many different backgrounds and perspectives.</p>
    `
  }
];

// ============================================
// PAGE NAVIGATION
// ============================================
function showPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + pageName);
  if (target) target.classList.add('active');

  // Update nav
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === pageName);
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Init animations for new page
  setTimeout(() => initFadeIns(), 100);

  // Run GSAP animations for home
  if (pageName === 'home') {
    setTimeout(() => runHomeAnimations(), 200);
  }
}

// ============================================
// ARTICLE DETAIL
// ============================================
function showArticleDetail(index) {
  const article = articleData[index];
  document.getElementById('articleDetailCat').textContent = article.cat;
  document.getElementById('articleDetailTitle').textContent = article.title;
  document.getElementById('articleDetailContent').innerHTML = article.content;

  // Hide articles grid, show detail
  document.querySelector('.articles-section .section-inner').style.display = 'none';
  document.getElementById('articleDetail').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function hideArticleDetail() {
  document.querySelector('.articles-section .section-inner').style.display = 'block';
  document.getElementById('articleDetail').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// BLOG DETAIL
// ============================================
function showBlogPost(index) {
  const post = blogPosts[index];
  document.getElementById('blogDetailCat').textContent = post.cat;
  document.getElementById('blogDetailTitle').textContent = post.title;
  document.getElementById('blogDetailContent').innerHTML = post.content;
  document.getElementById('blogListing').style.display = 'none';
  document.getElementById('blogDetail').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function hideBlogPost() {
  document.getElementById('blogListing').style.display = 'block';
  document.getElementById('blogDetail').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// CONTACT FORM
// ============================================
function submitForm() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  if (!name || !email) {
    if (!name) document.getElementById('name').style.borderColor = 'var(--color-water)';
    if (!email) document.getElementById('email').style.borderColor = 'var(--color-water)';
    return;
  }
  document.getElementById('contactFormBody').style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
}

// ============================================
// MOBILE MENU
// ============================================
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ============================================
// NAV SCROLL
// ============================================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// ============================================
// FADE-IN OBSERVER
// ============================================
function initFadeIns() {
  const els = document.querySelectorAll('.page.active .fade-in:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ============================================
// STARS
// ============================================
function createStars() {
  const container = document.getElementById('heroStars');
  if (!container) return;
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --dur: ${2 + Math.random() * 4}s;
      --delay: ${Math.random() * 4}s;
      opacity: ${0.1 + Math.random() * 0.5};
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
    `;
    container.appendChild(star);
  }
}

// ============================================
// GSAP HOME ANIMATIONS
// ============================================
function runHomeAnimations() {
  if (!window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ delay: 0.2 });

  tl.to('#heroEyebrow', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' })
    .to('#heroTitle', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.4')
    .to('#heroSub', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
    .to('#heroDesc', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
    .to('#heroBtns', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
    .to('#heroBook', { opacity: 1, x: 0, duration: 1, ease: 'power2.out' }, '-=0.8')
    .to('#heroScroll', { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3');

  // Set initial states
  gsap.set(['#heroEyebrow', '#heroTitle', '#heroSub', '#heroDesc', '#heroBtns'], { y: 30 });
  gsap.set('#heroBook', { x: 40 });
  gsap.set('#heroScroll', { opacity: 0 });
}

// ============================================
// EMBED BOOK COVER
// ============================================
const bookCoverB64 = '__BOOK_COVER__';

function setBookCovers(b64) {
  if (!b64 || b64 === '__BOOK_COVER__') return;
  const src = 'data:image/jpeg;base64,' + b64;
  document.querySelectorAll('[src*="__BOOK_COVER__"], #heroBookImg, #bookCoverSmall, #bookCoverDetail').forEach(img => {
    if (img && img.tagName === 'IMG') img.src = src;
  });
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  createStars();

  // Remove loader
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 700);
  }, 1800);

  // Init home animations after loader
  setTimeout(() => {
    runHomeAnimations();
    initFadeIns();
  }, 2000);
});

/* Christmas and New Year layer (20 Dec to 1 Jan, then it switches itself off).
   Settings for every site live in the festive-layer repo, src/sites.js. To remove it, delete this block. */
(function () {
  var s = document.createElement('script');
  s.src = 'https://festive-layer.vercel.app/festive.js';
  s.async = true;
  document.head.appendChild(s);
})();
