const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");
const submitButton = document.querySelector("[data-submit-button]");
const counters = document.querySelectorAll("[data-count]");
const roiForm = document.querySelector("[data-roi-form]");
const roiMeetings = document.querySelector("[data-roi-meetings]");
const roiDeal = document.querySelector("[data-roi-deal]");
const roiRate = document.querySelector("[data-roi-rate]");
const roiOutput = document.querySelector("[data-roi-output]");
const industryTabs = document.querySelector("[data-industry-tabs]");
const industryPanel = document.querySelector("[data-industry-panel]");

const industryContent = {
  saas: {
    title: "SaaS outreach angle",
    copy: "Target operations, growth, and revenue leaders with messages around adoption, efficiency, pipeline gaps, and measurable business outcomes.",
    points: ["Buyer roles: founders, revenue leaders, operations managers", "Primary hook: reduce manual work and create predictable growth", "CTA: short discovery call around workflow or revenue gaps"],
  },
  agencies: {
    title: "Agency outreach angle",
    copy: "Reach founders and account leaders who need more sales calls without adding another full-time internal sales hire.",
    points: ["Buyer roles: agency owners and growth managers", "Primary hook: consistent prospecting while delivery teams stay focused", "CTA: discuss target niches and weekly meeting goals"],
  },
  consulting: {
    title: "Consulting outreach angle",
    copy: "Start conversations with decision-makers around operational pain, revenue bottlenecks, and advisory needs.",
    points: ["Buyer roles: partners, directors, business owners", "Primary hook: better qualified conversations with high-fit accounts", "CTA: review offer and ideal client profile"],
  },
  finance: {
    title: "Finance outreach angle",
    copy: "Use professional, trust-led messaging for finance, accounting, lending, and advisory service buyers.",
    points: ["Buyer roles: CFOs, founders, finance leaders", "Primary hook: risk reduction, clarity, and growth support", "CTA: identify qualified companies worth a call"],
  },
  recruiting: {
    title: "Recruiting outreach angle",
    copy: "Target companies with hiring needs and build structured follow-up around roles, timing, and team growth.",
    points: ["Buyer roles: HR leaders, founders, department heads", "Primary hook: faster access to relevant hiring conversations", "CTA: map target roles and active hiring segments"],
  },
  services: {
    title: "B2B services outreach angle",
    copy: "Create direct outbound campaigns for professional services teams that need predictable prospect conversations.",
    points: ["Buyer roles: owners, operators, department leaders", "Primary hook: solve a specific business problem with clear context", "CTA: qualify fit and book a focused strategy call"],
  },
};

function syncHeader() {
  header?.classList.toggle("scrolled", window.scrollY > 24);
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function updateRoi() {
  if (!roiMeetings || !roiDeal || !roiRate || !roiOutput) return;

  const meetings = Number(roiMeetings.value) || 0;
  const deal = Number(roiDeal.value) || 0;
  const rate = (Number(roiRate.value) || 0) / 100;
  roiOutput.textContent = money.format(meetings * deal * rate);
}

function renderIndustry(industry) {
  const content = industryContent[industry];
  if (!content || !industryPanel) return;

  industryPanel.innerHTML = `
    <h3>${content.title}</h3>
    <p>${content.copy}</p>
    <ul>${content.points.map((point) => `<li>${point}</li>`).join("")}</ul>
  `;
}

navToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  header?.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
    header?.classList.remove("menu-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

roiForm?.addEventListener("input", updateRoi);

industryTabs?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-industry-tab]");
  if (!button) return;

  industryTabs.querySelectorAll("[data-industry-tab]").forEach((tab) => {
    tab.classList.toggle("active", tab === button);
  });
  renderIndustry(button.dataset.industryTab);
});

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (formNote) {
    formNote.textContent = "Sending your request...";
  }

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
  }

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        Accept: "application/json",
      },
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.success === "false") {
      throw new Error(result.message || "FormSubmit could not send this request.");
    }

    contactForm.reset();
    if (formNote) {
      formNote.textContent = "Submitted successfully. If this is the first submission, confirm the FormSubmit activation email in mohammadfaisal70786@gmail.com.";
    }
  } catch (error) {
    if (formNote) {
      formNote.textContent = `${error.message} Please check the FormSubmit activation email or try again.`;
    }
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "Submit";
    }
  }
});

if (counters.length) {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.count);
        const suffix = counter.textContent.includes("%") ? "%" : "";
        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = `${Math.round(target * eased)}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }

        counter.textContent = `0${suffix}`;
        requestAnimationFrame(tick);
        observer.unobserve(counter);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

window.addEventListener("scroll", syncHeader, { passive: true });

syncHeader();
updateRoi();
