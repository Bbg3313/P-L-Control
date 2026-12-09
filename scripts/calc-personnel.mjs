import {
  FIXED_PERSONNEL_NAMES,
  createDefaultPersonnel,
  getPersonnelMonthlyCost,
} from "../src/lib/personnel.ts";

/** 손익 웹에 등록된 연봉·현지팀 월액 (원화) */
const WEB_SALARIES = {
  성수린: { mode: "salary", annual: 57_000_000 },
  박양근: { mode: "salary", annual: 51_600_000 },
  안효재: { mode: "salary", annual: 34_000_000 },
  니키: { mode: "salary", annual: 40_250_000 },
  아리: { mode: "salary", annual: 30_000_000 },
  김소연: { mode: "salary", annual: 40_000_000 },
  정수민: { mode: "salary", annual: 27_000_000 },
  태국현지팀: { mode: "direct", monthly: 4_000_000 },
  베트남현지팀: { mode: "direct", monthly: 1_000_000 },
};

const personnel = createDefaultPersonnel().map((entry) => {
  const cfg = WEB_SALARIES[entry.name];
  if (!cfg) return entry;
  if (cfg.mode === "direct") {
    return {
      ...entry,
      inputMode: "direct",
      directMonthlyAmount: cfg.monthly,
      salaryAmount: 0,
      salaryBasis: "monthly",
    };
  }
  return {
    ...entry,
    inputMode: "salary",
    salaryAmount: cfg.annual,
    salaryBasis: "annual",
  };
});

const out = {};
for (const p of personnel) {
  out[p.name] = getPersonnelMonthlyCost(p);
}
console.log(JSON.stringify(out, null, 2));
