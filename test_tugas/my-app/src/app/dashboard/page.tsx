"use client";

import Button from "@/components/Button";
import ButtonPagination from "@/components/ButtonPagi";
import Link from "next/link";
import { useState, useEffect } from "react";

type Ide = {
  IDIde: string;
  judul: string;
  namaKatIde: string;
  IDKatIde: number;
  postDate: number;
  coverURL: string;
};

export default function Dashboard() {
  const [data, setData] = useState<Ide[]>([]);
  const [cursorStack, setCursorStack] = useState<string[]>([]);
  const [currentCursor, setCurrentCursor] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [kategoriList, setKategoriList] = useState<
    { Nama: string; Kode: number }[]
  >([]);
  const [selectedKategori, setSelectedKategori] = useState<number[]>([]);

  const fetchData = async (
    cursorValue: string | null = null,
    categories: number[] = []
  ) => {
    setLoading(true);
    try {
      const url = new URL("/api/daftaride", window.location.origin);

      url.searchParams.set("limit", "10");

      if (cursorValue) url.searchParams.set("cursor", cursorValue);
      if (categories.length > 0)
        url.searchParams.set("filter", categories.join(","));

      console.log("Fetching with cursor:", cursorValue);
      console.log("Selected categories:", categories);
      console.log("Final URL:", url.toString());

      const res = await fetch(url.toString());
      const result = await res.json();

      if (result.success && Array.isArray(result.daftarIde)) {
        setData(result.daftarIde);
        console.log(
          "Total item yang muncul selanjutnya: ",
          result.daftarIde.length
        );

        setNextCursor(result.cursor ?? null);
        setHasMore(result.masihAda ?? false);
        setCurrentCursor(cursorValue);
      }
    } catch (err) {
      console.error("Gagal ambil data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchKategoriList = async () => {
      try {
        const res = await fetch("/api/kategoriide");
        const result = await res.json();

        const kategoriData = result?.data?.KategoriIde;
        if (result.success && Array.isArray(kategoriData)) {
          setKategoriList(kategoriData);
        } else {
          console.error("Invalid Kategori API response", result);
        }
      } catch (err) {
        console.error("Failed to fetch kategori list:", err);
      }
    };

    fetchKategoriList();
  }, []);

  const handleNext = () => {
    if (nextCursor) {
      setCursorStack((prev) => [...prev, currentCursor || ""]);
      fetchData(nextCursor, selectedKategori);
    }
  };

  const handleReset = () => {
    setCursorStack([]);
    setCurrentCursor(null);

    fetchData(null, selectedKategori);
  };

  return (
    <div className="bg-white min-h-screen w-full">
      <div className=" flex justify-between bg-zinc-300 w-full ">
        <div className="p-4 text-stone-800 font-bold">CMS Admin Dashboard</div>
        <div className="p-2">
          <Link href={"/"}>
            <Button type="button" text="Log Out" />
          </Link>
        </div>
      </div>
      <div className="min-h-screen flex ">
        <div className=" w-40 min-h-screen ml-5 mt-4 bg-emerald-800">
          <div>
            <h2 className="p-4 font-bold text-white">Navigation</h2>
            <div className="flex flex-col justify-center items-center">
              <div className="flex flex-row hover:bg-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z"
                  />
                </svg>
                <button>Articles</button>
              </div>
              <div className="flex flex-row hover:bg-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
                <Link href={"/add"}>
                  <button>Add Articles</button>
                </Link>
              </div>
              <div className="flex flex-row hover:bg-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
                  />{" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
                <button type="button">Settings</button>
              </div>
            </div>
          </div>
        </div>
        <div className=" min-h-screen w-full ml-6 mt-4 mr-4 bg-zinc-300">
          <div className="flex justify-between">
            <p className="p-4 m-4 text-gray-800 font-bold">Articles</p>
            <div className="py-2 px-4 w-50 m-4">
              <Link href={"/add"}>
                <Button type="button" text="+ Add New Article" />
              </Link>
            </div>
          </div>
          <div>
            <div className="flex flex-col p-4">
              <div className="-m-1.5 overflow-x-auto">
                <div className="p-1.5 min-w-full inline-block align-middle">
                  {/* Bagian Filter */}
                  <div className="min-w-full  bg-emerald-800 ">
                    <h2 className="text-white p-4">Filter By Category: </h2>

                    {kategoriList.map((kategori) => (
                      <div
                        key={kategori.Kode}
                        className="inline-flex items-center gap-2 p-2"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            value={kategori.Kode.toString()}
                            checked={selectedKategori.includes(kategori.Kode)}
                            onChange={(e) => {
                              const kode = Number(e.target.value);
                              if (!isNaN(kode)) {
                                setSelectedKategori((prev) =>
                                  e.target.checked
                                    ? [...prev, kode]
                                    : prev.filter((k) => k !== kode)
                                );
                              } else {
                                console.warn(
                                  "Invalid category value:",
                                  e.target.value
                                );
                              }
                            }}
                            className="w-4 h-4 text-emerald-800 bg-gray-100 border-gray-300 rounded-sm focus:ring-emerald-800 dark:focus:ring-emerald-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-800 accent-emerald-800"
                          />
                          <label className="text-sm font-medium text-gray-900 dark:text-gray-300">
                            {kategori.Nama}
                          </label>
                        </div>
                      </div>
                    ))}
                    <button
                      onClick={() => {
                        setCursorStack([]);
                        setCurrentCursor(null);
                        fetchData(null, selectedKategori);
                        setData([]);
                      }}
                      className="p-4 justify-end bg-teal-600 rounded-2xl w-l h-10 pb-10 m-2 hover:bg-emerald-900"
                    >
                      Filter
                    </button>
                  </div>
                  <br />
                  <div className="overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-neutral-700">
                      <thead className="bg-emerald-800">
                        <tr className="divide-x divide-gray-200 dark:divide-neutral-700">
                          <th
                            scope="col"
                            className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase dark:text-white"
                          >
                            ID
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase dark:text-white"
                          >
                            namaKatIde
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase dark:text-white"
                          >
                            Judul
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase dark:text-white"
                          >
                            ID Ide
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase dark:text-white"
                          >
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((result) => (
                          <tr
                            className="odd:bg-white even:bg-gray-100 dark:odd:bg-neutral-900 dark:even:bg-neutral-800 divide-x divide-y divide-black"
                            key={result.IDIde}
                          >
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800 dark:text-neutral-200">
                              {result.IDKatIde}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800 dark:text-neutral-200">
                              {result.namaKatIde}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 dark:text-neutral-200">
                              {result.judul}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 dark:text-neutral-200">
                              {result.IDIde}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-start text-sm font-medium">
                              <div className="space-x-3 w-24">
                                <Button type="button" text="Delete" />
                                <Link href={`/add?id=${result.IDIde}`}>
                                  <Button type="button" text="Edit" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <br />
              <div className="flex justify-between">
                <ButtonPagination
                  text="Back To First"
                  onClick={handleReset}
                  disabled={loading || cursorStack.length === 0}
                  className=""
                />
                <ButtonPagination
                  text="Next"
                  onClick={handleNext}
                  disabled={!hasMore || loading}
                  className=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
