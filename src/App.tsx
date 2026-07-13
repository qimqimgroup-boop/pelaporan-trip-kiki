import React, { useState, useEffect } from 'react';
import { Plus, Moon, Sun, Trash2, Download, Menu, Home, Map, Layers, ArrowDownToLine, ArrowUpFromLine, DollarSign, Lightbulb, BarChart2, Database, Settings, X, Contact } from 'lucide-react';


type RowData = {
  id: string;
  item: string;
  nominal: number;
  keterangan: string;
};

const CurrencyInput = ({
  value,
  onChange,
  className
}: {
  value: number;
  onChange: (val: number) => void;
  className?: string;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [localValue, setLocalValue] = useState(value === 0 ? '' : value.toString());

  useEffect(() => {
    if (!isFocused) {
      setLocalValue(value === 0 ? '' : value.toString());
    }
  }, [value, isFocused]);

  const handleBlur = () => {
    setIsFocused(false);
    const parsed = parseInt(localValue.replace(/[^0-9]/g, ''), 10);
    onChange(isNaN(parsed) ? 0 : parsed);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setLocalValue(val);
  };

  const displayValue = isFocused
    ? localValue
    : value === 0
    ? ''
    : `Rp ${value.toLocaleString('id-ID')}`;

  return (
    <input
      type="text"
      value={displayValue}
      onChange={handleChange}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
      className={`outline-none bg-transparent ${className}`}
    />
  );
};

const SectionTable = ({
  title,
  data,
  setData,
  totalText,
  totalValue,
  isDarkMode
}: {
  title: string;
  data: RowData[];
  setData: React.Dispatch<React.SetStateAction<RowData[]>>;
  totalText: string;
  totalValue: number;
  isDarkMode: boolean;
}) => {
  const updateRow = (id: string, field: keyof RowData, value: any) => {
    setData((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const removeRow = (id: string) => {
    setData((prev) => prev.filter((row) => row.id !== id));
  };

  const addRow = () => {
    setData((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        item: '',
        nominal: 0,
        keterangan: ''
      }
    ]);
  };

  return (
    <section className={`border rounded shadow-sm flex flex-col overflow-hidden ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
      <div className={`p-3 border-b flex justify-between items-center ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
        <h2 className={`text-xs font-bold uppercase tracking-wide ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
          {title}
        </h2>
        <button
          onClick={addRow}
          className={`flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-bold uppercase transition-colors ${
            isDarkMode 
              ? 'bg-blue-900/30 text-blue-400 hover:bg-blue-900/50 border-blue-800'
              : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200'
          }`}
        >
          <Plus size={12} />
          Add Row
        </button>
      </div>
      <div className="flex-1 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className={`text-[10px] uppercase font-bold ${isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>
              <th className={`p-3 border-b border-r text-left w-[35%] ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>Item</th>
              <th className={`p-3 border-b border-r text-right w-[20%] ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>Nominal</th>
              <th className={`p-3 border-b border-r text-left w-[40%] ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>Keterangan</th>
              <th className={`p-3 border-b text-center w-[5%] ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}></th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {data.map((row) => (
              <tr key={row.id} className={`transition-colors border-b ${isDarkMode ? 'hover:bg-slate-700/50 border-slate-700' : 'hover:bg-blue-50 border-slate-200'}`}>
                <td className={`p-3 border-r font-sans font-medium ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-700 border-slate-200'}`}>
                  <input
                    className="w-full bg-transparent outline-none"
                    value={row.item}
                    onChange={(e) => updateRow(row.id, 'item', e.target.value)}
                  />
                </td>
                <td className={`p-3 border-r ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <CurrencyInput
                    value={row.nominal}
                    onChange={(val) => updateRow(row.id, 'nominal', val)}
                    className={`text-right bg-transparent w-full font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}
                  />
                </td>
                <td className={`p-3 border-r ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <input
                    className={`w-full bg-transparent outline-none font-sans ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}
                    value={row.keterangan}
                    onChange={(e) => updateRow(row.id, 'keterangan', e.target.value)}
                  />
                </td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => removeRow(row.id)}
                    className={`p-1.5 rounded transition-colors ${
                      isDarkMode 
                        ? 'text-slate-500 hover:text-red-400 hover:bg-slate-700' 
                        : 'text-slate-400 hover:text-red-500 hover:bg-red-50'
                    }`}
                    title="Remove row"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
            <tr className={isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}>
              <td className={`p-3 border-r font-sans font-bold uppercase ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-800 border-slate-200'}`}>{totalText}</td>
              <td className={`p-3 border-r text-right font-bold ${isDarkMode ? 'text-blue-400 border-slate-700' : 'text-blue-700 border-slate-200'}`}>Rp {totalValue.toLocaleString('id-ID')}</td>
              <td className={`p-3 border-r ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}></td>
              <td className="p-3"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

const TripCalculator = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const [generalInfo, setGeneralInfo] = useState({
    namaTrip: 'Trip Gandeng',
    tanggal: '',
    jumlahGuest: ''
  });

  const [operasionalUnit, setOperasionalUnit] = useState<RowData[]>([
    { id: 'ou1', item: 'Mobil', nominal: 750000, keterangan: '' },
    { id: 'ou2', item: 'BBM', nominal: 600000, keterangan: '' },
    { id: 'ou3', item: 'Tol + Parkir', nominal: 300000, keterangan: '' },
    { id: 'ou4', item: 'Pak Agus', nominal: 750000, keterangan: 'cek: pos unit atau crew?' },
    { id: 'ou5', item: 'Tiket Kereta', nominal: 330000, keterangan: '' },
    { id: 'ou6', item: '', nominal: 0, keterangan: '' },
    { id: 'ou7', item: '', nominal: 0, keterangan: '' }
  ]);

  const [trip1, setTrip1] = useState<RowData[]>([
    { id: 't1_1', item: 'Bromo', nominal: 1200000, keterangan: '' },
    { id: 't1_2', item: 'Sarapan', nominal: 300000, keterangan: '' },
    { id: 't1_3', item: '', nominal: 0, keterangan: '' },
    { id: 't1_4', item: '', nominal: 0, keterangan: '' },
    { id: 't1_5', item: '', nominal: 0, keterangan: '' }
  ]);

  const [trip2, setTrip2] = useState<RowData[]>([
    { id: 't2_1', item: 'Penginapan Bromo', nominal: 300000, keterangan: '' },
    { id: 't2_2', item: 'Bromo', nominal: 600000, keterangan: '' },
    { id: 't2_3', item: 'Riverside', nominal: 350000, keterangan: '' },
    { id: 't2_4', item: 'Ijen', nominal: 300000, keterangan: '' },
    { id: 't2_5', item: '', nominal: 0, keterangan: '' },
    { id: 't2_6', item: '', nominal: 0, keterangan: '' },
    { id: 't2_7', item: '', nominal: 0, keterangan: '' }
  ]);

  const [crew, setCrew] = useState<RowData[]>([
    { id: 'c1', item: 'Driver', nominal: 1000000, keterangan: '' },
    { id: 'c2', item: 'Guide', nominal: 1000000, keterangan: '' },
    { id: 'c3', item: 'Makan', nominal: 300000, keterangan: '' },
    { id: 'c4', item: 'Hotel', nominal: 200000, keterangan: '' },
    { id: 'c5', item: '', nominal: 0, keterangan: '' },
    { id: 'c6', item: '', nominal: 0, keterangan: '' },
    { id: 'c7', item: '', nominal: 0, keterangan: '' }
  ]);

  const [tagihan, setTagihan] = useState(10166000);
  const [tagihanKet, setTagihanKet] = useState('cek: 10.050.000 atau 10.166.000?');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tripCalculatorData');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.generalInfo) setGeneralInfo(parsed.generalInfo);
        if (parsed.operasionalUnit) setOperasionalUnit(parsed.operasionalUnit);
        if (parsed.trip1) setTrip1(parsed.trip1);
        if (parsed.trip2) setTrip2(parsed.trip2);
        if (parsed.crew) setCrew(parsed.crew);
        if (parsed.tagihan !== undefined) setTagihan(parsed.tagihan);
        if (parsed.tagihanKet !== undefined) setTagihanKet(parsed.tagihanKet);
      }
    } catch (e) {
      console.error("Failed to load saved data", e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const dataToSave = {
      generalInfo,
      operasionalUnit,
      trip1,
      trip2,
      crew,
      tagihan,
      tagihanKet
    };
    const timer = setTimeout(() => {
      localStorage.setItem('tripCalculatorData', JSON.stringify(dataToSave));
    }, 500);

    return () => clearTimeout(timer);
  }, [generalInfo, operasionalUnit, trip1, trip2, crew, tagihan, tagihanKet, isLoaded]);

  const sumNominal = (rows: RowData[]) =>
    rows.reduce((sum, row) => sum + (row.nominal || 0), 0);

  const totalOperasionalUnit = sumNominal(operasionalUnit);
  const totalTrip1 = sumNominal(trip1);
  const totalTrip2 = sumNominal(trip2);
  const totalCrew = sumNominal(crew);

  const totalOperasional =
    totalOperasionalUnit + totalTrip1 + totalTrip2 + totalCrew;
  const selisih = tagihan - totalOperasional;
  const margin = tagihan === 0 ? 0 : (selisih / tagihan) * 100;

  const exportToCSV = () => {
    const csvRows = [];
    // General Info
    csvRows.push(['Nama Trip', generalInfo.namaTrip]);
    csvRows.push(['Tanggal', generalInfo.tanggal]);
    csvRows.push(['Jumlah Guest', generalInfo.jumlahGuest]);
    csvRows.push([]);

    const addSectionToCSV = (title: string, data: RowData[], totalText: string, totalValue: number) => {
      csvRows.push([title]);
      csvRows.push(['Item', 'Nominal', 'Keterangan']);
      data.forEach(row => {
        if (row.item || row.nominal || row.keterangan) {
          csvRows.push([row.item, row.nominal, row.keterangan]);
        }
      });
      csvRows.push([totalText, totalValue, '']);
      csvRows.push([]);
    };

    addSectionToCSV('OPERASIONAL UNIT', operasionalUnit, 'TOTAL OPERASIONAL UNIT', totalOperasionalUnit);
    addSectionToCSV('TRIP 1', trip1, 'TOTAL TRIP 1', totalTrip1);
    addSectionToCSV('TRIP 2', trip2, 'TOTAL TRIP 2', totalTrip2);
    addSectionToCSV('CREW', crew, 'TOTAL CREW', totalCrew);

    csvRows.push(['RINGKASAN']);
    csvRows.push(['Total Operasional', totalOperasional, 'jumlah 4 total di atas']);
    csvRows.push(['Tagihan', tagihan, tagihanKet]);
    csvRows.push(['Selisih / Keuntungan', selisih, 'Tagihan - Total Operasional']);
    csvRows.push(['Margin Keuntungan', `${margin.toFixed(1)}%`, '']);

    const csvContent = csvRows.map(row => row.map(cell => {
      let stringCell = String(cell);
      if (stringCell.includes(',') || stringCell.includes('"') || stringCell.includes('\n')) {
        stringCell = `"${stringCell.replace(/"/g, '""')}"`;
      }
      return stringCell;
    }).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `Laporan_Trip_${generalInfo.namaTrip.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-4xl flex flex-col gap-4 pb-12 mx-auto">
      {/* Header Section */}
      <header className={`px-6 py-4 flex justify-between items-center border-b-2 border-blue-500 rounded shadow-sm w-full ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-900 text-white'}`}>
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-lg font-bold tracking-tight leading-none uppercase">Laporan Operasional Trip</h1>
            <p className="text-[10px] text-slate-400 font-mono mt-1">TRIP MANAGEMENT SYSTEM • SPREADSHEET VIEW</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-3 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase transition-colors"
            title="Export to CSV"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </header>

        <div className={`text-[11px] italic py-2 px-3 border rounded shadow-sm ${
          isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
        }`}>
          Isi sel <span className={`font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>BIRU</span> (nominal + keterangan). Semua TOTAL & keuntungan terhitung otomatis. Sel KUNING = angka
        </div>

        {/* General Info Table */}
        <section className={`border rounded shadow-sm flex flex-col overflow-hidden ${
          isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <div className="flex-1 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody className="font-mono text-xs">
                <tr className={`transition-colors border-b ${isDarkMode ? 'hover:bg-slate-700/50 border-slate-700' : 'hover:bg-blue-50 border-slate-200'}`}>
                  <td className={`p-3 border-r font-sans font-medium w-[40%] ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-700 border-slate-200'}`}>Nama Trip</td>
                  <td className={`p-3 border-r w-[20%] ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                    <input
                      className={`w-full outline-none bg-transparent text-right font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}
                      value={generalInfo.namaTrip}
                      onChange={(e) => setGeneralInfo({ ...generalInfo, namaTrip: e.target.value })}
                    />
                  </td>
                  <td className="p-3 w-[40%]"></td>
                </tr>
                <tr className={`transition-colors border-b ${isDarkMode ? 'hover:bg-slate-700/50 border-slate-700' : 'hover:bg-blue-50 border-slate-200'}`}>
                  <td className={`p-3 border-r font-sans font-medium ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-700 border-slate-200'}`}>Tanggal</td>
                  <td className={`p-3 border-r ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                    <input
                      className={`w-full outline-none bg-transparent text-right font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}
                      value={generalInfo.tanggal}
                      onChange={(e) => setGeneralInfo({ ...generalInfo, tanggal: e.target.value })}
                    />
                  </td>
                  <td className="p-3"></td>
                </tr>
                <tr className={`transition-colors ${isDarkMode ? 'hover:bg-slate-700/50' : 'hover:bg-blue-50'}`}>
                  <td className={`p-3 border-r font-sans font-medium ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-700 border-slate-200'}`}>Jumlah Guest</td>
                  <td className={`p-3 border-r ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                    <input
                      className={`w-full outline-none bg-transparent text-right font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}
                      value={generalInfo.jumlahGuest}
                      onChange={(e) => setGeneralInfo({ ...generalInfo, jumlahGuest: e.target.value })}
                    />
                  </td>
                  <td className="p-3"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Sections */}
        <SectionTable
          title="OPERASIONAL UNIT"
          data={operasionalUnit}
          setData={setOperasionalUnit}
          totalText="TOTAL OPERASIONAL UNIT"
          totalValue={totalOperasionalUnit}
          isDarkMode={isDarkMode}
        />

        <SectionTable
          title="TRIP 1"
          data={trip1}
          setData={setTrip1}
          totalText="TOTAL TRIP 1"
          totalValue={totalTrip1}
          isDarkMode={isDarkMode}
        />

        <SectionTable
          title="TRIP 2"
          data={trip2}
          setData={setTrip2}
          totalText="TOTAL TRIP 2"
          totalValue={totalTrip2}
          isDarkMode={isDarkMode}
        />

        <SectionTable
          title="CREW"
          data={crew}
          setData={setCrew}
          totalText="TOTAL CREW"
          totalValue={totalCrew}
          isDarkMode={isDarkMode}
        />

        {/* Ringkasan Section */}
        <section className={`border rounded shadow-sm flex flex-col overflow-hidden mb-4 ${
          isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
        }`}>
          <div className={`p-3 border-b flex justify-between items-center ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <h2 className={`text-xs font-bold uppercase tracking-wide ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>RINGKASAN</h2>
          </div>
          <div className="flex-1 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody className="font-mono text-xs">
                <tr className={`border-b ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <td className={`p-3 border-r font-sans font-bold w-[40%] ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-800 border-slate-200'}`}>Total Operasional</td>
                  <td className={`p-3 border-r text-right font-bold w-[20%] ${isDarkMode ? 'text-blue-400 border-slate-700' : 'text-blue-700 border-slate-200'}`}>
                    Rp {totalOperasional.toLocaleString('id-ID')}
                  </td>
                  <td className={`p-3 italic font-sans w-[40%] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>jumlah 4 total di atas</td>
                </tr>
                <tr className={`transition-colors border-b ${isDarkMode ? 'hover:bg-slate-700/50 border-slate-700 bg-slate-800' : 'hover:bg-blue-50 border-slate-200 bg-white'}`}>
                  <td className={`p-3 border-r font-sans font-bold ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-800 border-slate-200'}`}>Tagihan</td>
                  <td className={`p-0 border-r ${isDarkMode ? 'bg-[#3b3518] border-slate-700' : 'bg-[#fffbeb] border-slate-200'}`}>
                    <div className="flex justify-end items-center p-3 w-full h-full">
                      <CurrencyInput
                        value={tagihan}
                        onChange={setTagihan}
                        className={`text-right font-bold w-full ${isDarkMode ? 'text-yellow-400' : 'text-blue-700'}`}
                      />
                      <span className={`font-bold ml-1 whitespace-nowrap ${isDarkMode ? 'text-yellow-400' : 'text-blue-700'}`}> [1]</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <input
                      className={`w-full outline-none bg-transparent font-sans ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}
                      value={tagihanKet}
                      onChange={(e) => setTagihanKet(e.target.value)}
                    />
                  </td>
                </tr>
                <tr className={`border-b ${isDarkMode ? 'bg-blue-900/20 border-slate-700' : 'bg-blue-50 border-slate-200'}`}>
                  <td className={`p-3 border-r font-sans font-bold ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-800 border-slate-200'}`}>Selisih / Keuntungan</td>
                  <td className={`p-3 border-r text-right font-bold ${isDarkMode ? 'text-emerald-400 border-slate-700' : 'text-emerald-600 border-slate-200'}`}>
                    Rp {selisih.toLocaleString('id-ID')}
                  </td>
                  <td className={`p-3 italic font-sans ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Tagihan - Total Operasional</td>
                </tr>
                <tr className={isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}>
                  <td className={`p-3 border-r font-sans font-bold ${isDarkMode ? 'text-slate-300 border-slate-700' : 'text-slate-800 border-slate-200'}`}>Margin Keuntungan</td>
                  <td className={`p-3 border-r text-right font-bold ${isDarkMode ? 'text-emerald-400 border-slate-700' : 'text-emerald-600 border-slate-200'}`}>{margin.toFixed(1)}%</td>
                  <td className="p-3"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Notes Section */}
        <section className={`border rounded shadow-sm p-4 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
          <h3 className={`text-xs font-bold mb-3 tracking-wide uppercase border-b pb-1 ${isDarkMode ? 'text-red-400 border-slate-700' : 'text-red-600 border-slate-200'}`}>CATATAN VERIFIKASI</h3>
          <ul className={`text-[11px] space-y-2 leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <li>• Total Operasional Unit di dokumen asli tertulis 2.270.000, tapi rincian berjumlah 2.730.000 (kurang catat 460.000). Sheet ini pakai angka OTOMATIS yang benar.</li>
            <li>• Tagihan di dokumen ada 2 versi: header 10.050.000, ringkasan 10.166.000. Sel Tagihan diisi 10.166.000 — ganti kalau angka lain yang final.</li>
            <li>[1] Isi tagihan final. Dokumen asli punya 2 versi: header 10.050.000 vs ringkasan 10.166.000.</li>
          </ul>
        </section>
    </div>
  );
};

const DashboardModule = ({ isDarkMode }: { isDarkMode: boolean }) => (
  <div className="w-full max-w-5xl flex flex-col gap-6 p-4">
    <div className="mb-2">
      <h2 className={`text-2xl font-bold tracking-tight uppercase ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Dashboard Overview</h2>
      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Monthly operational statistics and recent activities.</p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { label: 'Total Revenue', value: 'Rp 45.5M', color: 'text-blue-500', bg: isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50' },
        { label: 'Total Expenses', value: 'Rp 28.2M', color: 'text-red-500', bg: isDarkMode ? 'bg-red-500/10' : 'bg-red-50' },
        { label: 'Net Profit', value: 'Rp 17.3M', color: 'text-emerald-500', bg: isDarkMode ? 'bg-emerald-500/10' : 'bg-emerald-50' },
        { label: 'Total Trips', value: '24', color: 'text-purple-500', bg: isDarkMode ? 'bg-purple-500/10' : 'bg-purple-50' },
      ].map((stat, i) => (
        <div key={i} className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-sm flex flex-col`}>
          <span className={`text-[10px] uppercase font-bold tracking-wider mb-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</span>
          <span className={`text-xl md:text-2xl font-black tracking-tight ${stat.color}`}>{stat.value}</span>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className={`col-span-2 p-5 rounded-xl border shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <h3 className={`text-xs font-bold uppercase tracking-wide mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Monthly Statistics</h3>
        <div className={`h-48 w-full flex items-end gap-2 p-4 rounded-lg ${isDarkMode ? 'bg-slate-950/50' : 'bg-slate-50'}`}>
          {/* Placeholder for bar chart */}
          {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end gap-1 group">
              <div className={`w-full rounded-t-sm bg-blue-500/80 group-hover:bg-blue-400 transition-colors duration-300`} style={{ height: `${h}%` }}></div>
            </div>
          ))}
        </div>
      </div>

      <div className={`p-5 rounded-xl border shadow-sm flex flex-col ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <h3 className={`text-xs font-bold uppercase tracking-wide mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Trip Status</h3>
        <div className="space-y-4 flex-1">
          {[
            { label: 'Running Trips', count: 3, color: 'text-amber-500' },
            { label: 'Completed Trips', count: 18, color: 'text-emerald-500' },
            { label: 'Upcoming Trips', count: 5, color: 'text-blue-500' }
          ].map((status, i) => (
            <div key={i} className={`flex items-center justify-between p-3 rounded-lg border ${isDarkMode ? 'border-slate-800 bg-slate-800/50' : 'border-slate-100 bg-slate-50'}`}>
              <span className={`text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{status.label}</span>
              <span className={`font-bold ${status.color}`}>{status.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const PlaceholderModule = ({ title, isDarkMode }: { title: string, isDarkMode: boolean }) => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8 w-full max-w-lg mx-auto">
    <div className={`p-6 rounded-full mb-6 ${isDarkMode ? 'bg-slate-800/50' : 'bg-slate-100'}`}>
      <Settings size={48} className={isDarkMode ? 'text-slate-600' : 'text-slate-300'} />
    </div>
    <h2 className={`text-2xl font-bold uppercase tracking-tight mb-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{title}</h2>
    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
      This module is part of the QIM QIM Tour Operation Manager blueprint and is currently under construction.
    </p>
  </div>
);

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsMobile(true);
        setIsSidebarOpen(false);
      } else {
        setIsMobile(false);
        setIsSidebarOpen(true);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navigation = [
    { name: 'Dashboard', icon: <Home size={18} /> },
    { name: 'Trip Report', icon: <Map size={18} /> },
    { name: 'Multi Trip Report', icon: <Layers size={18} /> },
    { name: 'Income', icon: <ArrowDownToLine size={18} /> },
    { name: 'Expenses', icon: <ArrowUpFromLine size={18} /> },
    { name: 'Profit Calculation', icon: <DollarSign size={18} /> },
    { name: 'Smart Summary', icon: <Lightbulb size={18} /> },
    { name: 'Analytics', icon: <BarChart2 size={18} /> },
    { name: 'Export', icon: <Download size={18} /> },
    { name: 'Backup & Restore', icon: <Database size={18} /> },
    { name: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className={`flex h-screen overflow-hidden ${isDarkMode ? 'bg-slate-950 text-slate-200' : 'bg-[#f8fafc] text-slate-900'} font-sans transition-colors duration-300`}>
      
      {/* Sidebar Overlay (Mobile) */}
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed md:relative z-50 w-64 h-full flex flex-col border-r transition-transform duration-300 ${
          isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className={`flex items-center justify-between p-4 border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              Q
            </div>
            <div>
              <h1 className="font-bold tracking-tight leading-none text-sm uppercase">QIM QIM</h1>
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-0.5">Tour Manager</p>
            </div>
          </div>
          {isMobile && (
            <button onClick={() => setIsSidebarOpen(false)} className={`p-1.5 rounded-md ${isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
          <div className="text-[10px] font-bold uppercase tracking-wider mb-2 mt-2 px-3 text-slate-500">Modules</div>
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActiveTab(item.name);
                if (isMobile) setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === item.name
                  ? isDarkMode 
                    ? 'bg-blue-900/30 text-blue-400' 
                    : 'bg-blue-50 text-blue-700'
                  : isDarkMode
                    ? 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                    : 'text-slate-600 hover:bg-slate-100/50 hover:text-slate-900'
              }`}
            >
              <span className={activeTab === item.name ? (isDarkMode ? 'text-blue-400' : 'text-blue-600') : (isDarkMode ? 'text-slate-500' : 'text-slate-400')}>
                {item.icon}
              </span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className={`p-4 border-t text-[10px] font-mono text-center ${isDarkMode ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'}`}>
          v1.0.0-PRO (Offline)
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className={`h-14 border-b flex items-center justify-between px-4 z-10 shrink-0 shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={`p-2 rounded-md -ml-2 transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
            >
              <Menu size={20} />
            </button>
            <h2 className={`font-bold text-sm tracking-wide uppercase hidden sm:block ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{activeTab}</h2>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-yellow-400' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] tracking-wider border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
              ADM
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="p-4 md:p-6 lg:p-8 flex justify-center min-h-full">
            {activeTab === 'Dashboard' ? (
              <DashboardModule isDarkMode={isDarkMode} />
            ) : activeTab === 'Trip Report' || activeTab === 'Profit Calculation' ? (
              <TripCalculator isDarkMode={isDarkMode} />
            ) : (
              <PlaceholderModule title={activeTab} isDarkMode={isDarkMode} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

