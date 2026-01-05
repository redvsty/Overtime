import React, { useState } from 'react';
import { Download, Plus, Trash2, FileSpreadsheet } from 'lucide-react';

export default function OvertimeTracker() {
  const [overtimeRecords, setOvertimeRecords] = useState([]);
  const [formData, setFormData] = useState({
    tanggal: '',
    jamMulai: '',
    jamSelesai: '',
    detailPekerjaan: '',
    namaCustomer: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.tanggal || !formData.jamMulai || !formData.jamSelesai || 
        !formData.detailPekerjaan || !formData.namaCustomer) {
      alert('Mohon lengkapi semua field!');
      return;
    }

    const newRecord = {
      id: Date.now(),
      ...formData
    };

    setOvertimeRecords(prev => [...prev, newRecord]);
    
    // Reset form
    setFormData({
      tanggal: '',
      jamMulai: '',
      jamSelesai: '',
      detailPekerjaan: '',
      namaCustomer: ''
    });
  };

  const handleDelete = (id) => {
    setOvertimeRecords(prev => prev.filter(record => record.id !== id));
  };

  const exportToExcel = () => {
    if (overtimeRecords.length === 0) {
      alert('Tidak ada data untuk diekspor!');
      return;
    }

    // Create CSV content
    let csvContent = 'Tanggal,Jam Mulai,Jam Selesai,Detail Pekerjaan,Nama Customer\n';
    
    overtimeRecords.forEach(record => {
      const row = [
        record.tanggal,
        record.jamMulai,
        record.jamSelesai,
        `"${record.detailPekerjaan}"`,
        record.namaCustomer
      ].join(',');
      csvContent += row + '\n';
    });

    // Create blob and download
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `Data_Lembur_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (dateString) => {
    const [year, month, day] = dateString.split('-');
    return `${day}-${month}-${year}`;
  };

  const calculateDuration = (start, end) => {
    const [startHour, startMin] = start.split(':').map(Number);
    const [endHour, endMin] = end.split(':').map(Number);
    
    let totalMinutes = (endHour * 60 + endMin) - (startHour * 60 + startMin);
    
    if (totalMinutes < 0) {
      totalMinutes += 24 * 60;
    }
    
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    
    return `${hours} jam ${minutes} menit`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileSpreadsheet className="w-8 h-8 text-indigo-600" />
              <h1 className="text-3xl font-bold text-gray-800">Pencatat Lembur</h1>
            </div>
            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              Export ke Excel
            </button>
          </div>
        </div>

        {/* Form Input */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Tambah Data Lembur</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal
                </label>
                <input
                  type="date"
                  name="tanggal"
                  value={formData.tanggal}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Customer
                </label>
                <input
                  type="text"
                  name="namaCustomer"
                  value={formData.namaCustomer}
                  onChange={handleInputChange}
                  placeholder="Masukkan nama customer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jam Mulai
                </label>
                <input
                  type="time"
                  name="jamMulai"
                  value={formData.jamMulai}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jam Selesai
                </label>
                <input
                  type="time"
                  name="jamSelesai"
                  value={formData.jamSelesai}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detail Pekerjaan
              </label>
              <textarea
                name="detailPekerjaan"
                value={formData.detailPekerjaan}
                onChange={handleInputChange}
                placeholder="Masukkan detail pekerjaan lembur"
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors w-full md:w-auto"
            >
              <Plus className="w-5 h-5" />
              Tambah Data
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Data Lembur ({overtimeRecords.length})
          </h2>
          
          {overtimeRecords.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileSpreadsheet className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Belum ada data lembur</p>
              <p className="text-sm">Tambahkan data lembur menggunakan form di atas</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-indigo-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tanggal</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Jam Mulai</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Jam Selesai</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Durasi</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Detail Pekerjaan</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Customer</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {overtimeRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-800">
                        {formatDate(record.tanggal)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-800">{record.jamMulai}</td>
                      <td className="px-4 py-3 text-sm text-gray-800">{record.jamSelesai}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {calculateDuration(record.jamMulai, record.jamSelesai)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-800 max-w-xs">
                        {record.detailPekerjaan}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-800">{record.namaCustomer}</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleDelete(record.id)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}