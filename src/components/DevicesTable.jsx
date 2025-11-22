"use client";

import { useEffect, useState } from "react";

export default function DevicesTable() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    fetch("/api/devices")
      .then((res) => res.json())
      .then((data) => setDevices(data.data || []));
  }, []);

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Danh sách thiết bị</h2>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">Tên thiết bị</th>
            <th className="border p-2">Model</th>
            <th className="border p-2">Phòng ban</th>
            <th className="border p-2">Tình trạng</th>
            <th className="border p-2">Ngày lắp đặt</th>
            <th className="border p-2">Ghi chú</th>
          </tr>
        </thead>

        <tbody>
          {devices.map((d) => (
            <tr key={d.id} className="hover:bg-gray-50">
              <td className="border p-2">{d.id}</td>
              <td className="border p-2">{d.name}</td>
              <td className="border p-2">{d.model}</td>
              <td className="border p-2">{d.department_name}</td>
              <td className="border p-2">{d.status_name}</td>
              <td className="border p-2">{d.install_date}</td>
              <td className="border p-2">{d.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
