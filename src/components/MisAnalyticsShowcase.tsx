import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  FileSpreadsheet,
  Database,
  Layers,
  Search,
  TrendingUp,
  Table2,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';

type ActiveTab = 'powerbi' | 'excel' | 'mis';
type CampusFilter = 'all' | 'nigeria' | 'canada' | 'enterprise';
type LedgerStatus = 'all' | 'Verified' | 'Review';

interface MisRecord {
  id: string;
  cohort: string;
  region: string;
  recordsProcessed: number;
  completionRate: number;
  avgScore: number;
  status: 'Verified' | 'Review';
}

const BI_DATA_BY_CAMPUS: Record<
  CampusFilter,
  {
    label: string;
    totalRecords: string;
    completionRate: string;
    avgProficiency: string;
    refreshSla: string;
    daxExpression: string;
    breakdown: { name: string; value: number; target: number }[];
  }
> = {
  all: {
    label: 'All Institutions & Enterprise MIS',
    totalRecords: '48,920',
    completionRate: '96.4%',
    avgProficiency: '88.7%',
    refreshSla: '1.2s',
    daxExpression: `Proficiency YoY % = 
VAR CurrentTerm = CALCULATE(AVERAGE(FactAssessments[Score]), DimTerm[IsCurrent] = TRUE())
VAR PriorTerm = CALCULATE(AVERAGE(FactAssessments[Score]), DATEADD(DimCalendar[Date], -1, YEAR))
RETURN DIVIDE(CurrentTerm - PriorTerm, PriorTerm, 0)`,
    breakdown: [
      { name: 'FIS Academic Portal (NG & CA)', value: 94, target: 90 },
      { name: 'Secondary & Basic School MIS', value: 89, target: 85 },
      { name: 'Operations & Financial Ledgers', value: 92, target: 88 },
      { name: 'Cohort Training Analytics', value: 96, target: 90 },
    ],
  },
  nigeria: {
    label: 'Nigeria Campus & Local Portals',
    totalRecords: '29,410',
    completionRate: '95.8%',
    avgProficiency: '87.4%',
    refreshSla: '1.1s',
    daxExpression: `NG Attendance Index = 
CALCULATE(
  DIVIDE(SUM(FactAttendance[DaysPresent]), SUM(FactAttendance[TotalDays])),
  DimRegion[CountryCode] = "NG"
)`,
    breakdown: [
      { name: 'STEM & Computing Assessments', value: 93, target: 88 },
      { name: 'Term Attendance Compliance', value: 96, target: 92 },
      { name: 'Fee Reconciliation (Excel ETL)', value: 98, target: 95 },
      { name: 'Parent Portal Engagement', value: 87, target: 80 },
    ],
  },
  canada: {
    label: 'Canada International Pathway',
    totalRecords: '11,240',
    completionRate: '98.1%',
    avgProficiency: '91.6%',
    refreshSla: '0.9s',
    daxExpression: `CA Credit Readiness = 
CALCULATE(
  COUNTROWS(FactTranscripts),
  FactTranscripts[CreditStatus] = "Approved",
  DimRegion[CountryCode] = "CA"
)`,
    breakdown: [
      { name: 'International Credit Alignment', value: 97, target: 92 },
      { name: 'AI Quiz Mastery Rate', value: 92, target: 85 },
      { name: 'Official Transcript Audit', value: 99, target: 95 },
      { name: 'Curriculum Benchmark Index', value: 91, target: 88 },
    ],
  },
  enterprise: {
    label: 'Enterprise & Client MIS Reporting',
    totalRecords: '8,270',
    completionRate: '94.9%',
    avgProficiency: '89.2%',
    refreshSla: '1.4s',
    daxExpression: `Net Margin Variance = 
SUMX(
  FactOperations,
  FactOperations[ActualRevenue] - FactOperations[ForecastCost]
)`,
    breakdown: [
      { name: 'Executive Power BI Scorecards', value: 95, target: 90 },
      { name: 'Power Query Data Hygiene', value: 97, target: 92 },
      { name: 'Automated Weekly Excel Packs', value: 94, target: 90 },
      { name: 'SQL Warehouse Sync Rate', value: 99, target: 95 },
    ],
  },
};

const MIS_LEDGER_ROWS: MisRecord[] = [
  { id: 'MIS-2026-01', cohort: 'FIS Senior STEM Cohort', region: 'Nigeria / Canada', recordsProcessed: 1240, completionRate: 98.2, avgScore: 91.4, status: 'Verified' },
  { id: 'MIS-2026-02', cohort: 'FIS Online Quiz & LMS Sync', region: 'Edmonton / Ogun', recordsProcessed: 3890, completionRate: 96.7, avgScore: 88.9, status: 'Verified' },
  { id: 'MIS-2026-03', cohort: 'Ajebo High Academic Registry', region: 'Ogun State, NG', recordsProcessed: 1620, completionRate: 94.5, avgScore: 85.6, status: 'Verified' },
  { id: 'MIS-2026-04', cohort: 'Mercy Heritage Term Ledger', region: 'Nigeria', recordsProcessed: 980, completionRate: 95.1, avgScore: 87.2, status: 'Verified' },
  { id: 'MIS-2026-05', cohort: 'Fee & Budget Variance Audit', region: 'Multi-Campus', recordsProcessed: 740, completionRate: 91.0, avgScore: 82.8, status: 'Review' },
  { id: 'MIS-2026-06', cohort: 'Python & ML Bootcamp MIS', region: 'NG / UK / US', recordsProcessed: 510, completionRate: 97.4, avgScore: 92.1, status: 'Verified' },
];

export const MisAnalyticsShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('powerbi');
  const [campusFilter, setCampusFilter] = useState<CampusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LedgerStatus>('all');

  const currentBi = BI_DATA_BY_CAMPUS[campusFilter];

  const filteredRows = useMemo(() => {
    return MIS_LEDGER_ROWS.filter((row) => {
      const matchesStatus = statusFilter === 'all' || row.status === statusFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        row.cohort.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [searchQuery, statusFilter]);

  return (
    <section id="mis-analytics" className="py-20 bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-amber-400 mb-3">
              <BarChart3 className="w-4 h-4" />
              <span>Management Information Systems · Business Intelligence · Data Analysis</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white max-w-2xl">
              MIS Engineering, Excel Modeling & Power BI Analytics
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-2 max-w-3xl">
              Transforming raw institutional, academic, and operational datasets into automated Management Information Systems, Power Query pipelines, and executive Power BI dashboards.
            </p>
          </div>

          {/* Interactive View Switcher */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 self-start lg:self-auto">
            {[
              { id: 'powerbi', label: 'Power BI Dashboards', icon: BarChart3 },
              { id: 'excel', label: 'Excel & MIS Ledger', icon: FileSpreadsheet },
              { id: 'mis', label: 'MIS & ETL Stack', icon: Database },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as ActiveTab)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Power BI Interactive Dashboard */}
        {activeTab === 'powerbi' && (
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  <span>Power BI Executive Intelligence Preview</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Interactive Star-Schema KPI slicer demonstrating DAX reporting across school portals and enterprise operations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                {(
                  [
                    { id: 'all', label: 'All Units' },
                    { id: 'nigeria', label: 'Nigeria' },
                    { id: 'canada', label: 'Canada' },
                    { id: 'enterprise', label: 'Enterprise' },
                  ] as const
                ).map((slicer) => (
                  <button
                    key={slicer.id}
                    onClick={() => setCampusFilter(slicer.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      campusFilter === slicer.id
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {slicer.label}
                  </button>
                ))}
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4">
                <div className="text-xs text-slate-400">Records Modeled</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-white mt-1">
                  {currentBi.totalRecords}
                </div>
                <div className="text-[11px] text-amber-400 mt-1">Star Schema Fact Table</div>
              </div>

              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4">
                <div className="text-xs text-slate-400">Data Completeness</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
                  {currentBi.completionRate}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Power Query Validated</div>
              </div>

              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4">
                <div className="text-xs text-slate-400">Mean Performance Index</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-cyan-400 mt-1">
                  {currentBi.avgProficiency}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Weighted DAX Measure</div>
              </div>

              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4">
                <div className="text-xs text-slate-400">Report Query Latency</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-white mt-1">
                  {currentBi.refreshSla}
                </div>
                <div className="text-[11px] text-emerald-400 mt-1">DirectQuery / Incremental Sync</div>
              </div>
            </div>

            {/* Chart Breakdown + DAX Code */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{currentBi.label} — Target Attainment</span>
                  <span className="text-slate-400 font-mono tabular-nums">Actual vs Benchmark (%)</span>
                </div>

                <div className="space-y-4 bg-slate-950 p-5 rounded-xl border border-slate-800">
                  {currentBi.breakdown.map((item) => (
                    <div key={item.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-200 font-medium">{item.name}</span>
                        <span className="font-mono tabular-nums text-amber-300 font-semibold">
                          {item.value}% <span className="text-slate-500 font-normal">/ {item.target}% target</span>
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full transition-all duration-300"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">Active DAX Measure Definition</span>
                  <span className="text-amber-400 font-mono text-[11px]">Power BI Semantic Layer</span>
                </div>
                <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-[11px] font-mono text-amber-200 overflow-x-auto leading-relaxed">
                  {currentBi.daxExpression}
                </pre>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Built with Row-Level Security (RLS), calendar intelligence tables, and automated scheduled refresh pipelines connecting PostgreSQL, Excel workbooks, and portal APIs.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Excel & MIS Data Ledger */}
        {activeTab === 'excel' && (
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Table2 className="w-5 h-5 text-emerald-400" />
                  <span>Excel Power Query & MIS Audit Ledger</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Automated data cleaning, XLOOKUP reconciliation, PivotTable summaries, and VBA reporting workflows.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter cohort or region..."
                    className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                  {(['all', 'Verified', 'Review'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        statusFilter === status
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {status === 'all' ? 'All' : status}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Clean Tabular Data Grid */}
            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] font-semibold text-slate-400 bg-slate-900/60">
                    <th className="py-3 px-4">Batch ID</th>
                    <th className="py-3 px-4">MIS Dataset / Cohort</th>
                    <th className="py-3 px-4">Region</th>
                    <th className="py-3 px-4 text-right">Records</th>
                    <th className="py-3 px-4 text-right">Completion</th>
                    <th className="py-3 px-4 text-right">Mean Score</th>
                    <th className="py-3 px-4 text-right">Audit Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-xs">
                  {filteredRows.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 px-4 text-center text-slate-400">
                        No MIS batches match your current filter.{' '}
                        <button
                          onClick={() => {
                            setSearchQuery('');
                            setStatusFilter('all');
                          }}
                          className="text-emerald-400 hover:underline font-medium ml-1"
                        >
                          Reset filters
                        </button>
                      </td>
                    </tr>
                  ) : (
                    filteredRows.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-900/50 transition-colors">
                        <td className="py-3 px-4 font-mono tabular-nums text-slate-400">{row.id}</td>
                        <td className="py-3 px-4 font-medium text-white">{row.cohort}</td>
                        <td className="py-3 px-4 text-slate-300">{row.region}</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-200">
                          {row.recordsProcessed.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-emerald-400">
                          {row.completionRate.toFixed(1)}%
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-cyan-300">
                          {row.avgScore.toFixed(1)}%
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span
                            className={`text-xs font-medium ${
                              row.status === 'Verified' ? 'text-emerald-400' : 'text-amber-400'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
                <div className="font-semibold text-emerald-400">Power Query (M) ETL</div>
                <p className="text-slate-400 leading-relaxed">
                  Unpivoting, schema normalization, duplicate eradication, and multi-workbook consolidation with one-click refresh.
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
                <div className="font-semibold text-amber-400">Dynamic Formulas & Financial Models</div>
                <p className="text-slate-400 leading-relaxed">
                  XLOOKUP, INDEX/MATCH, SUMIFS, dynamic arrays (FILTER, UNIQUE), and scenario sensitivity modeling.
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
                <div className="font-semibold text-cyan-400">PivotTables & VBA Macros</div>
                <p className="text-slate-400 leading-relaxed">
                  Interactive slicer workbooks, automated PDF report exports, and Python-to-Excel (openpyxl / pandas) pipelines.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: MIS & ETL Stack */}
        {activeTab === 'mis' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Management Information Systems (MIS)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                End-to-end design of institutional and business MIS frameworks—bridging live web portals, SQL databases, and executive decision reporting.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Student & academic assessment record systems (FIS Portal)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Operational KPI tracking, attendance & financial audits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Role-based governance & audit trail logging</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Advanced Microsoft Excel Analytics</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                High-precision spreadsheet engineering for finance, operations, academic grading, and automated executive reporting packs.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Power Query (M) ETL & Data Model relationships</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>PivotTables, PivotCharts & interactive Excel dashboards</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>VBA Macros & Python (Pandas/OpenPyXL) automation</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Power BI Business Intelligence</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Interactive, executive-ready Power BI reports powered by clean Star Schema modeling, custom DAX measures, and automated cloud refreshes.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Complex DAX time-intelligence & cohort calculations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>SQL / PostgreSQL & API direct connector modeling</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Row-Level Security (RLS) & stakeholder drill-through</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
