"use client";

import { useMemo } from "react";

export default function DevicesTable({ data }) {
  const devices = useMemo(() => data || [], [data]);

  return (
    <div className="w-full overflow-x-auto border rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Tên thiết bị</th>
            <th className="p-3 border">Model</th>
            <th className="p-3 border">Phòng ban</th>
            <th className="p-3 border">Trạng thái</th>
            <th className="p-3 border">Hành động</th>
          </tr>
        </thead>

        <tbody>
          {devices.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center p-4">
                Không có dữ liệu
              </td>
            </tr>
          )}

          {devices.map((d) => (
            <tr key={d.id} className="hover:bg-gray-50">
              <td className="p-3 border">{d.id}</td>
              <td className="p-3 border">{d.name}</td>
              <td className="p-3 border">{d.model}</td>
              <td className="p-3 border">{d.departmentName}</td>
              <td className="p-3 border">{d.statusName}</td>
              <td className="p-3 border">
                <div className="flex gap-2">
                  <a
                    href={`/devices/${d.id}`}
                    className="px-2 py-1 bg-blue-500 text-white rounded"
                  >
                    Xem
                  </a>
                  <a
                    href={`/devices/edit/${d.id}`}
                    className="px-2 py-1 bg-green-500 text-white rounded"
                  >
                    Sửa
                  </a>
                  <button
                    className="px-2 py-1 bg-red-500 text-white rounded"
                    onClick={() => console.log("delete", d.id)}
                  >
                    Xóa
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
