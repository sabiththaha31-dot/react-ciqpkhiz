import React, { useState } from "react";

const questions = [
  {
    topic: "Cash vs Accrual",
    q: "A company delivers $8,000 of services in March but invoices in April. Under accrual accounting, when is revenue recognized?",
    options: ["April, when invoiced", "March, when services were delivered", "When cash is received", "When the client confirms receipt"],
    answer: 1,
    explanation: "Under accrual accounting (IAS 1), revenue is recognized when earned — i.e., when the service is delivered (March), not when invoiced or cash received."
  },
  {
    topic: "Depreciation",
    q: "An asset costs $60,000, has a residual value of $6,000 and a useful life of 6 years. What is the annual straight-line depreciation?",
    options: ["$10,000", "$9,000", "$54,000", "$6,000"],
    answer: 1,
    explanation: "SLM = (Cost – Residual) / Life = ($60,000 – $6,000) / 6 = $54,000 / 6 = $9,000 per year."
  },
  {
    topic: "Depreciation",
    q: "Which method charges more depreciation in the early years of an asset's life?",
    options: ["Straight-Line Method", "Units of Production", "Reducing Balance Method", "Sum-of-the-years digits only"],
    answer: 2,
    explanation: "The Reducing Balance (Declining Balance) method applies a fixed % to the NBV, resulting in a higher charge in early years as NBV is highest."
  },
  {
    topic: "Prepaid Expenses",
    q: "A company pays $24,000 for a 12-month insurance policy on 1 July. What is the prepaid expense balance on 31 December (6 months later)?",
    options: ["$24,000", "$12,000", "$6,000", "$0"],
    answer: 1,
    explanation: "$24,000 / 12 months = $2,000/month. After 6 months, $12,000 has been expensed. Remaining prepaid = $12,000."
  },
  {
    topic: "Prepaid Expenses",
    q: "Where does a prepaid expense appear on the financial statements?",
    options: ["Income Statement as an expense", "Balance Sheet as a current liability", "Balance Sheet as a current asset", "Cash Flow as a financing outflow"],
    answer: 2,
    explanation: "A prepaid expense represents a future benefit already paid for — it is a current asset on the balance sheet until the benefit is consumed."
  },
  {
    topic: "Accruals",
    q: "Employees earn $30,000 in December, paid on 5 January. What is the correct December journal entry?",
    options: [
      "Dr Bank $30,000 | Cr Salary Expense $30,000",
      "Dr Salary Expense $30,000 | Cr Accrued Salaries $30,000",
      "Dr Accrued Salaries $30,000 | Cr Bank $30,000",
      "No entry until January"
    ],
    answer: 1,
    explanation: "Under accrual accounting, the expense is incurred in December. Dr Salary Expense (P&L) and Cr Accrued Salaries (current liability) to record the obligation."
  },
  {
    topic: "Accruals",
    q: "Which of the following is an example of deferred income?",
    options: [
      "Revenue earned but not yet invoiced",
      "Expense incurred but not yet paid",
      "Cash received for a 12-month service contract not yet started",
      "Salary payable at year end"
    ],
    answer: 2,
    explanation: "Deferred income is cash received before the service/goods are delivered — it's a current LIABILITY. Example: upfront annual subscription payment."
  },
  {
    topic: "Aging Report",
    q: "A company has $50,000 in receivables overdue 90+ days. Using a 50% provision rate, what is the bad debt provision?",
    options: ["$50,000", "$25,000", "$10,000", "$5,000"],
    answer: 1,
    explanation: "$50,000 × 50% = $25,000. This provision is recorded as Dr Bad Debt Expense | Cr Allowance for Doubtful Accounts."
  },
  {
    topic: "Aging Report",
    q: "What does DSO (Days Sales Outstanding) measure?",
    options: [
      "How quickly a company pays its suppliers",
      "The average number of days to collect payment from customers",
      "The number of days inventory is held",
      "The average days between invoice and goods delivery"
    ],
    answer: 1,
    explanation: "DSO = (Trade Receivables / Revenue) × 365. It measures how efficiently a company collects cash from credit sales. Lower DSO = better."
  },
  {
    topic: "Inventory",
    q: "Under IAS 2, at what value must inventory be carried?",
    options: [
      "At cost only",
      "At market value",
      "At the lower of cost and net realisable value (NRV)",
      "At the higher of cost and NRV"
    ],
    answer: 2,
    explanation: "IAS 2 requires inventory to be valued at the LOWER of cost and NRV. If NRV falls below cost, a write-down is required immediately."
  },
  {
    topic: "Inventory",
    q: "Which inventory cost formula is NOT permitted under IFRS (IAS 2)?",
    options: ["FIFO", "Weighted Average Cost", "LIFO", "Specific Identification"],
    answer: 2,
    explanation: "LIFO (Last-In, First-Out) is prohibited under IFRS because it tends to understate inventory values and distort profits. It is allowed under US GAAP."
  },
  {
    topic: "IFRS 16 Leases",
    q: "Under IFRS 16, what does a lessee recognise at the commencement of a lease?",
    options: [
      "Only a lease expense in the P&L",
      "A Right-of-Use Asset and a Lease Liability",
      "Only a Lease Liability",
      "Nothing, until first payment is made"
    ],
    answer: 1,
    explanation: "IFRS 16 requires lessees to recognise a Right-of-Use (ROU) Asset and a corresponding Lease Liability at the present value of future lease payments."
  },
  {
    topic: "IFRS 16 Leases",
    q: "Which of the following leases qualifies for the IFRS 16 short-term exemption?",
    options: [
      "A 3-year office lease",
      "A 14-month equipment hire",
      "An 11-month rolling equipment hire with no renewal option",
      "A 5-year vehicle lease with an early exit option after 12 months"
    ],
    answer: 2,
    explanation: "IFRS 16 exempts leases with a term of 12 months or less at commencement. The 11-month hire with no extension qualifies. The 5-year lease does not (option doesn't shorten the term automatically)."
  },
  {
    topic: "Cash Flow",
    q: "In the indirect method, how is depreciation treated in the cash flow statement?",
    options: [
      "Deducted from net profit (it's a cash outflow)",
      "Added back to net profit (it's a non-cash expense)",
      "Listed under investing activities",
      "Listed under financing activities"
    ],
    answer: 1,
    explanation: "Depreciation is a non-cash expense that reduced net profit but did NOT use cash. So it's added BACK to net profit in the indirect method operating section."
  },
  {
    topic: "Cash Flow",
    q: "Free Cash Flow is calculated as:",
    options: [
      "Net Profit + Depreciation",
      "Operating Cash Flow - Capital Expenditure",
      "Revenue - Operating Expenses",
      "EBITDA - Tax"
    ],
    answer: 1,
    explanation: "FCF = Operating Cash Flow – Capex. It shows cash available after maintaining/expanding assets — used for dividends, debt repayment, acquisitions."
  },
  {
    topic: "IFRS Standards",
    q: "Under IFRS 15, how many steps are in the revenue recognition model?",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "IFRS 15 uses a 5-step model: (1) Identify contract, (2) Identify performance obligations, (3) Determine transaction price, (4) Allocate price to POs, (5) Recognise revenue when/as each PO is satisfied."
  },
  {
    topic: "IFRS Standards",
    q: "Under IFRS 9, the ECL (Expected Credit Loss) model uses how many stages?",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "IFRS 9 ECL uses 3 stages: Stage 1 (12-month ECL, performing), Stage 2 (lifetime ECL, significant credit risk increase), Stage 3 (lifetime ECL, credit-impaired/defaulted)."
  },
  {
    topic: "IFRS Standards",
    q: "Under IAS 36, what is the 'recoverable amount' of an asset?",
    options: [
      "The original cost of the asset",
      "The lower of Fair Value Less Costs to Sell and Value in Use",
      "The higher of Fair Value Less Costs to Sell and Value in Use",
      "The Net Book Value of the asset"
    ],
    answer: 2,
    explanation: "IAS 36: Recoverable Amount = HIGHER of Fair Value Less Costs to Sell (FVLCTS) and Value in Use (VIU). An impairment loss arises when carrying amount exceeds recoverable amount."
  },
  {
    topic: "General",
    q: "Which financial statement shows a company's financial position at a specific point in time?",
    options: ["Income Statement", "Cash Flow Statement", "Balance Sheet", "Statement of Changes in Equity"],
    answer: 2,
    explanation: "The Balance Sheet (Statement of Financial Position) shows assets, liabilities, and equity at a specific date. The Income Statement shows performance over a period."
  },
  {
    topic: "General",
    q: "A company reports a net profit of $500,000 but negative operating cash flow of -$200,000. What could explain this?",
    options: [
      "The company has too many fixed assets",
      "Receivables and inventory have grown significantly (cash tied up in working capital)",
      "The company paid too many dividends",
      "Depreciation was too high"
    ],
    answer: 1,
    explanation: "A profitable but cash-poor company usually has working capital issues — rapid growth in receivables (customers not paying) or inventory build-up consumes cash. This highlights why cash flow analysis is crucial alongside profitability."
  },
];

const topicColors = {
  "Cash vs Accrual": "#1a237e",
  "Depreciation": "#283593",
  "Prepaid Expenses": "#1b5e20",
  "Accruals": "#4a148c",
  "Aging Report": "#e65100",
  "Inventory": "#880e4f",
  "IFRS 16 Leases": "#01579b",
  "Cash Flow": "#2e7d32",
  "IFRS Standards": "#b71c1c",
  "General": "#37474f",
};

export default function AccountsQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExp, setShowExp] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState([]);
  const [finished, setFinished] = useState(false);
  const [mode, setMode] = useState("quiz"); // quiz | review

  const q = questions[current];
  const color = topicColors[q.topic] || "#1a237e";
  const total = questions.length;

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExp(true);
    const correct = idx === q.answer;
    if (correct) setScore(s => s + 1);
    setAnswered(prev => [...prev, { q: current, selected: idx, correct }]);
  };

  const handleNext = () => {
    if (current + 1 >= total) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setShowExp(false);
    }
  };

  const restart = () => {
    setCurrent(0); setSelected(null); setShowExp(false);
    setScore(0); setAnswered([]); setFinished(false); setMode("quiz");
  };

  const pct = Math.round((score / total) * 100);
  const grade = pct >= 85 ? { label: "Excellent! 🏆", color: "#1b5e20" }
              : pct >= 70 ? { label: "Good Job! 👍", color: "#1565c0" }
              : pct >= 50 ? { label: "Keep Practicing 📚", color: "#e65100" }
              : { label: "More Revision Needed 💪", color: "#b71c1c" };

  if (finished) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e8eaf6 0%, #fce4ec 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui, sans-serif", padding: 20 }}>
        <div style={{ background: "white", borderRadius: 16, padding: 40, maxWidth: 600, width: "100%", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", textAlign: "center" }}>
          <div style={{ fontSize: 60, marginBottom: 8 }}>🎯</div>
          <h1 style={{ color: "#1a237e", marginBottom: 4 }}>Quiz Complete!</h1>
          <p style={{ color: "#555", marginBottom: 24 }}>Accounts Executive Interview Practice</p>
          <div style={{ background: "linear-gradient(135deg, #1a237e, #283593)", borderRadius: 12, padding: 24, color: "white", marginBottom: 24 }}>
            <div style={{ fontSize: 52, fontWeight: 800 }}>{score}/{total}</div>
            <div style={{ fontSize: 24, opacity: 0.9 }}>{pct}%</div>
            <div style={{ fontSize: 18, marginTop: 8, color: "#ffd54f" }}>{grade.label}</div>
          </div>
          {/* Topic breakdown */}
          <div style={{ textAlign: "left", marginBottom: 24 }}>
            <h3 style={{ color: "#1a237e", marginBottom: 12 }}>Performance by Topic</h3>
            {Object.keys(topicColors).map(topic => {
              const tqs = answered.filter((a, i) => questions[i].topic === topic);
              if (tqs.length === 0) return null;
              const correct = tqs.filter(a => a.correct).length;
              const pctT = Math.round((correct / tqs.length) * 100);
              return (
                <div key={topic} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
                    <span style={{ fontWeight: 600, color: topicColors[topic] }}>{topic}</span>
                    <span style={{ color: "#555" }}>{correct}/{tqs.length}</span>
                  </div>
                  <div style={{ background: "#f5f5f5", borderRadius: 4, height: 8 }}>
                    <div style={{ width: `${pctT}%`, background: pctT >= 70 ? "#1b5e20" : pctT >= 50 ? "#e65100" : "#b71c1c", borderRadius: 4, height: 8, transition: "width 0.5s" }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button onClick={restart} style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 8, padding: "12px 28px", fontSize: 15, cursor: "pointer", fontWeight: 600 }}>
              🔄 Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e8eaf6 0%, #e3f2fd 100%)", fontFamily: "system-ui, sans-serif", padding: 20, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Header */}
      <div style={{ width: "100%", maxWidth: 700, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#1a237e" }}>📊 Accounts Executive Quiz</div>
            <div style={{ fontSize: 13, color: "#666" }}>Question {current + 1} of {total}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#1a237e" }}>{score}</div>
            <div style={{ fontSize: 12, color: "#888" }}>correct</div>
          </div>
        </div>
        {/* Progress bar */}
        <div style={{ background: "#ddd", borderRadius: 6, height: 8 }}>
          <div style={{ width: `${((current) / total) * 100}%`, background: `linear-gradient(90deg, #1a237e, #1565c0)`, borderRadius: 6, height: 8, transition: "width 0.4s" }} />
        </div>
      </div>

      {/* Question Card */}
      <div style={{ background: "white", borderRadius: 16, padding: 28, maxWidth: 700, width: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.10)" }}>
        {/* Topic badge */}
        <div style={{ display: "inline-block", background: color, color: "white", borderRadius: 20, padding: "4px 14px", fontSize: 12, fontWeight: 700, marginBottom: 14 }}>
          {q.topic}
        </div>

        <h2 style={{ color: "#1a237e", fontSize: 17, lineHeight: 1.5, marginBottom: 22, fontWeight: 600 }}>
          {q.q}
        </h2>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.options.map((opt, i) => {
            let bg = "white", border = "2px solid #e0e0e0", textColor = "#333";
            if (selected !== null) {
              if (i === q.answer) { bg = "#e8f5e9"; border = "2px solid #1b5e20"; textColor = "#1b5e20"; }
              else if (i === selected && selected !== q.answer) { bg = "#ffebee"; border = "2px solid #b71c1c"; textColor = "#b71c1c"; }
              else { bg = "#fafafa"; textColor = "#aaa"; }
            }
            return (
              <div key={i} onClick={() => handleSelect(i)}
                style={{ background: bg, border, borderRadius: 10, padding: "13px 16px", cursor: selected === null ? "pointer" : "default", color: textColor, fontSize: 14, fontWeight: 500, transition: "all 0.2s", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 28, height: 28, borderRadius: "50%", background: selected !== null && i === q.answer ? "#1b5e20" : selected !== null && i === selected ? "#b71c1c" : "#f0f0f0", color: selected !== null ? "white" : "#666", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                  {selected !== null && i === q.answer ? "✓" : selected !== null && i === selected ? "✗" : String.fromCharCode(65 + i)}
                </span>
                {opt}
              </div>
            );
          })}
        </div>

        {/* Explanation */}
        {showExp && (
          <div style={{ marginTop: 18, background: selected === q.answer ? "#e8f5e9" : "#fff8e1", border: `1px solid ${selected === q.answer ? "#a5d6a7" : "#ffe082"}`, borderRadius: 10, padding: 14 }}>
            <div style={{ fontWeight: 700, color: selected === q.answer ? "#1b5e20" : "#e65100", marginBottom: 6, fontSize: 14 }}>
              {selected === q.answer ? "✅ Correct!" : "❌ Not quite — here's why:"}
            </div>
            <div style={{ fontSize: 13, color: "#444", lineHeight: 1.6 }}>{q.explanation}</div>
          </div>
        )}

        {/* Next button */}
        {showExp && (
          <button onClick={handleNext}
            style={{ marginTop: 20, width: "100%", background: `linear-gradient(135deg, ${color}, #1565c0)`, color: "white", border: "none", borderRadius: 10, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            {current + 1 >= total ? "See Results 🎯" : "Next Question →"}
          </button>
        )}
      </div>

      {/* Question dots */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxWidth: 700, marginTop: 16, justifyContent: "center" }}>
        {questions.map((_, i) => {
          const ans = answered.find(a => a.q === i);
          let bg = i === current ? "#1a237e" : ans ? (ans.correct ? "#1b5e20" : "#b71c1c") : "#ddd";
          return <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: bg }} />;
        })}
      </div>
    </div>
  );
}
