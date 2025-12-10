/* ------------------------- */
/*  Dashboard Data           */
/* ------------------------- */

const dashboardData = {
    today: [
      {
        icon: "https://cdn-icons-png.flaticon.com/512/3209/3209265.png",
        title: "Finish Weekly Assignments",
        desc: "Ongoing Assignments for the Week:",
        list: ["CSE 2407", "PHIL 2201", "CSE 2004"]
      }
    ],
  
    goals: [
      {
        icon: "https://cdn-icons-png.flaticon.com/512/1694/1694364.png",
        title: "Reach Weekly Goals",
        desc: "Track your weekly progress.",
        list: ["Complete 3 assignments", "Study 5 hours", "Exercise twice"]
      }
    ],
  
    notes: [
      {
        icon: "https://cdn-icons-png.flaticon.com/512/1828/1828919.png",
        title: "Notes to Self",
        desc: "What do you have in mind?",
        list: ["Become More Productive", "Fix Sleep Schedule", "Lower Screen Time"]
      }
    ]
  };
  
  /* ------------------------- */
  /*  Switching Between Tabs            */
  /* ------------------------- */
  
  let activeTab = "today";
  let activeIndex = 0;
  
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".tab-btn.active").classList.remove("active");
      btn.classList.add("active");
  
      activeTab = btn.dataset.tab;
      activeIndex = 0;
  
      renderItem();
    });
  });
  
  /* ------------------------- */
  /*  Dashboard  */
  /* ------------------------- */
  
  function renderItem() {
    const data = dashboardData[activeTab][activeIndex];
  
    document.getElementById("itemIcon").src = data.icon;
    document.getElementById("itemTitle").textContent = data.title;
    document.getElementById("itemDesc").textContent = data.desc;
  
    const listContainer = document.getElementById("itemList");
    listContainer.innerHTML = "";
    data.list.forEach(entry => {
      const li = document.createElement("li");
      li.textContent = entry;
      listContainer.appendChild(li);
    });
  
    document.getElementById("itemCounter").textContent =
      `${activeIndex + 1} / ${dashboardData[activeTab].length}`;
  }
  
  renderItem();
  
  /* ------------------------- */
  /*  BUTTONS         */
  /* ------------------------- */
  
  document.getElementById("prevItem").onclick = () => {
    activeIndex =
      (activeIndex - 1 + dashboardData[activeTab].length) %
      dashboardData[activeTab].length;
    renderItem();
  };
  
  document.getElementById("nextItem").onclick = () => {
    activeIndex =
      (activeIndex + 1) % dashboardData[activeTab].length;
    renderItem();
  };
  
  /* ------------------------- */
  /*  QUOTES API               */
  /* ------------------------- */
  
  async function loadQuote() {
    const quoteText = document.getElementById("quoteText");
  
    try {
      const response = await fetch("https://api.quotable.io/random", {
        cache: "no-cache"
      });
  
      if (!response.ok) throw new Error("API returned an error");
  
      const data = await response.json();
      quoteText.textContent = `"${data.content}" — ${data.author}`;
  
    } catch (error) {
      quoteText.textContent = "Could not load quote.";
      console.error("Quote Error:", error);
    }
  }
  
  document.getElementById("newQuoteBtn").onclick = loadQuote;
  window.addEventListener("DOMContentLoaded", loadQuote);
  
  /* ------------------------- */
  /*  Study Timer for Focus Mode) */
  /* ------------------------- */
  
  let timerDuration = 25 * 60;
  let timerRemaining = timerDuration;
  let timerInterval = null;
  
  const timerDisplay = document.getElementById("timerDisplay");
  const focusTimerBox = document.getElementById("focusTimer");
  
  function updateTimerUI() {
    const min = Math.floor(timerRemaining / 60);
    const sec = timerRemaining % 60;
    timerDisplay.textContent =
      `${min}:${sec < 10 ? "0" + sec : sec}`;
  }
  
  document.getElementById("startTimerBtn").onclick = () => {
    if (timerInterval) return;
  
    timerInterval = setInterval(() => {
      timerRemaining--;
  
      if (timerRemaining <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        alert("Time's up! Great work 🎉");
        timerRemaining = timerDuration;
      }
  
      updateTimerUI();
    }, 1000);
  };
  
  document.getElementById("pauseTimerBtn").onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
  };
  
  document.getElementById("resetTimerBtn").onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRemaining = timerDuration;
    updateTimerUI();
  };
  
  updateTimerUI();
  
  /* ------------------------- */
  /*  Toggle Focus Mode        */
  /* ------------------------- */
  
  document.getElementById("focusModeBtn").onclick = () => {
    document.body.classList.toggle("focus-active");
  
    if (document.body.classList.contains("focus-active")) {
      focusTimerBox.classList.remove("hidden");
    } else {
      focusTimerBox.classList.add("hidden");
    }
  };
  
  /* ------------------------- */
  /*  Dark Mode               */
  /* ------------------------- */
  
  document.getElementById("toggleThemeBtn").onclick = () => {
    document.body.classList.toggle("dark");
  };
  