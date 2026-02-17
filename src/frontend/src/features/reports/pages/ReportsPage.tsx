import { useState } from 'react';
import { FileText, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useGetItems, useGetSales, useGetAdjustments } from '@/hooks/useQueries';
import { getCurrentYear, getCurrentMonth, getMonthName } from '@/lib/time';
import { computeMonthlyReport, computeYearlyReport } from '../lib/reporting';
import ReportTable from '../components/ReportTable';
import ReportPrintHeader from '../components/ReportPrintHeader';

export default function ReportsPage() {
  const { data: items = [] } = useGetItems();
  const { data: sales = [] } = useGetSales();
  const { data: adjustments = [] } = useGetAdjustments();

  const currentYear = getCurrentYear();
  const currentMonth = getCurrentMonth();

  const [selectedYear, setSelectedYear] = useState(currentYear.toString());
  const [selectedMonth, setSelectedMonth] = useState(currentMonth.toString());

  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  const monthlyReport = computeMonthlyReport(
    items,
    sales,
    adjustments,
    parseInt(selectedYear),
    parseInt(selectedMonth)
  );

  const yearlyReport = computeYearlyReport(
    items,
    sales,
    adjustments,
    parseInt(selectedYear)
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between no-print">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
          <p className="text-muted-foreground mt-1">View monthly and yearly inventory summaries</p>
        </div>
        <Button onClick={handlePrint}>
          <Printer className="h-4 w-4 mr-2" />
          Print Report
        </Button>
      </div>

      <Tabs defaultValue="monthly" className="space-y-6">
        <TabsList className="no-print">
          <TabsTrigger value="monthly">Monthly Report</TabsTrigger>
          <TabsTrigger value="yearly">Yearly Report</TabsTrigger>
        </TabsList>

        <TabsContent value="monthly" className="space-y-6">
          <Card className="no-print">
            <CardHeader>
              <CardTitle>Select Period</CardTitle>
              <CardDescription>Choose the month and year for the report</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="month">Month</Label>
                  <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                    <SelectTrigger id="month">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((month) => (
                        <SelectItem key={month} value={month.toString()}>
                          {getMonthName(month)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger id="year">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="print-content">
            <ReportPrintHeader
              title="Monthly Inventory Report"
              period={`${getMonthName(parseInt(selectedMonth))} ${selectedYear}`}
            />

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {getMonthName(parseInt(selectedMonth))} {selectedYear} Summary
                </CardTitle>
                <CardDescription>
                  Sales and stock levels for the selected month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ReportTable report={monthlyReport} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="yearly" className="space-y-6">
          <Card className="no-print">
            <CardHeader>
              <CardTitle>Select Period</CardTitle>
              <CardDescription>Choose the year for the report</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-w-xs">
                <Label htmlFor="year-yearly">Year</Label>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger id="year-yearly">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="print-content">
            <ReportPrintHeader
              title="Yearly Inventory Report"
              period={selectedYear}
            />

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {selectedYear} Annual Summary
                </CardTitle>
                <CardDescription>
                  Sales and stock levels for the entire year
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ReportTable report={yearlyReport} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

