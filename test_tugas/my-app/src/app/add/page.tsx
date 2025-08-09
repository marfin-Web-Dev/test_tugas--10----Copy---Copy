"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Tiptap from "../../components/TipTap";
import { useSearchParams } from "next/navigation";
import { auth } from "../lib/firebase";
import { Editor } from "@tiptap/react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

export default function AddArtikel() {
  // LOGIC DIBAWAH SINI

  // Logic JUDUL ARTIKEL
  const [ArticleTitle, setArticleTitle] = useState("");
  // Logic Cover Image
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [coverPreviewURL, setCoverPreviewURL] = useState<string>("");

  // Logic KATEGORI ARTIKEL
  const [kategoriList, setKategoriList] = useState<
    { Nama: string; Kode: number }[]
  >([]);
  const [selectedKategori, setSelectedKategori] = useState<{
    Nama: string;
    Kode: number;
  } | null>(null);

  const [showDropdown, setShowDropdown] = useState(false);
  useEffect(() => {
    const fetchKategoriList = async () => {
      try {
        const res = await fetch("/api/kategoriide");
        const result = await res.json();

        if (result.success && Array.isArray(result?.data?.KategoriIde)) {
          setKategoriList(result?.data?.KategoriIde);
        } else {
          console.error("Invalid Kategori API response", result);
        }
      } catch (err) {
        console.error("Failed to fetch kategori list:", err);
      }
    };
    fetchKategoriList();
  }, []);

  type AddtionalImageType = {
    file: File | null;
    previewUrl: string;
  };

  // Logic Additional Image
  const [additionalImage, setAdditionalImage] = useState<AddtionalImageType[]>([
    { file: null, previewUrl: "" },
    { file: null, previewUrl: "" },
    { file: null, previewUrl: "" },
    { file: null, previewUrl: "" },
  ]);

  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [content, setContent] = useState<string>("");

  useEffect(() => {
    if (!id) return;

    const fetchDetail = async () => {
      try {
        const res = await fetch(`/api/detailide?id=${id}`);
        const data = await res.json();

        if (!data.detailIde) {
          throw new Error("detailIde kosong atau null");
        }

        setArticleTitle(data.detailIde.judul);
        setCoverPreviewURL(data.detailIde.URLcover);
        setSelectedKategori({
          Nama: data.detailIde.namaKatIde,
          Kode: data.detailIde.IDKatIde,
        });
        setContent(data.detailIde.isi);
      } catch (err) {
        console.error("Gagal ambil detail artikel", err);
      }
      const res = await fetch(`/api/detailide?id=${id}`);
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`API Error: ${res.status} - ${errText}`);
      }
    };

    fetchDetail();
  }, [id]);

  // harusnya ini yang di atur
  const [editor, setEditor] = useState<Editor | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editor) {
      alert("Editor belum siap bro. Coba tunggu sebentar.");
      return;
    }
    const content = editor?.getHTML() ?? "";
    const plainText = editor?.getText() ?? "";

    if (plainText.trim().length < 2) {
      alert("isi artikel minimal 2 karakter");
      return;
    }
    console.log("🔥 HTML:", editor?.getHTML());
    console.log("📝 Text:", editor?.getText());
    //IDToken harus diperiksa dulu

    const user = auth.currentUser;
    if (!user) {
      alert("Belum login bang");
      return;
    }

    const IDToken = await user.getIdToken();
    const formdata = new FormData();

    formdata.append("IDToken", IDToken);
    formdata.append("judul", ArticleTitle);
    formdata.append("isi", plainText);
    formdata.append("IDKatIde", selectedKategori?.Kode.toString() ?? "");

    //gambar opsional berarti coba pake kondisi
    if (coverImageFile) {
      formdata.append("cover", coverImageFile);
    }

    additionalImage.forEach((img) => {
      if (img.file) formdata.append("images", img.file);
    });

    try {
      const res = await fetch("/api/postide", {
        method: "POST",
        body: formdata,
      });

      const result = await res.json();

      if (result.success) {
        alert(result.message);
        console.log("Artikel berhasil di submit dengan judul ", result);
        router.push("/dashboard");
      } else {
        alert("Gagal Submit " + result.message);
        console.log("ada error di: ", result);
      }
    } catch (error) {
      alert("gagal mengirim data ke server");
      console.error("anda mengalami error saat submit", error);
    }
  };

  return (
    <div>
      <div className="bg-white">
        <div className=" flex justify-between bg-zinc-300">
          <div className="p-4 text-stone-900 font-bold">
            CMS Admin Dashboard
          </div>
          <div className="p-2">
            <Link href={"/"}>
              {/* BISA JADI KOMPONEN */}
              <Button text="Logout" type="button" />
            </Link>
          </div>
        </div>
        <div className="flex min-h-screen">
          <div className=" w-40 h-min-screen ml-5 mt-4 bg-emerald-800">
            <div>
              <h1 className="p-4 font-bold text-white">Navigation</h1>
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
                  <Link href={"/dashboard"}>
                    <button>Articles</button>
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
          <div className=" flex-1 w-l ml-6 mt-4 mr-4 bg-zinc-300">
            <div className="flex items-center gap-4">
              <p className=" p-4 m-4 text-gray-800 font-bold">
                Add New Article
              </p>
              <div
                className="ml-auto p-4 m-4 items-end w-50"
                onClick={handleSubmit}
              >
                <Button text="Save Article" type="button" />
              </div>
              <div className="p-4 m-4 w-50 justify-end">
                <Link href={"/dashboard"}>
                  <Button type="button" text="Cancel" />
                </Link>
              </div>
            </div>
            <div>
              <div className="flex flex-col p-4">
                <div className="-m-1.5 overflow-x-auto">
                  <div className="p-1.5 min-w-full inline-block align-middle">
                    {/* Artikel Title */}
                    <div className="min-w-full  bg-emerald-800 ">
                      <label className="p-2">
                        {/* seharusnya nanti {ArticeTitle} */}
                        Article Title
                      </label>
                      <textarea
                        id="message"
                        className="resize-none block p-1 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="Write your thoughts here..."
                        value={ArticleTitle}
                        onChange={(e) => setArticleTitle(e.target.value)}
                      ></textarea>
                    </div>

                    <br />
                    {/* Artikel Cover Image */}
                    <div className="min-w-full  bg-emerald-800  ">
                      <div className="inline-flex items-center gap-4 p-4">
                        <p>Cover Image: </p>
                        <label
                          htmlFor="coverUpload"
                          className="w-50 text-white bg-teal-600 hover:bg-teal-900 font-medium rounded-lg text-sm px-5 py-2.5 text-center ml-4"
                        >
                          Upload Cover Image
                        </label>
                        <input
                          id="coverUpload"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setCoverImageFile(file);
                              setCoverPreviewURL(URL.createObjectURL(file));
                            }
                          }}
                        />
                        {coverPreviewURL && (
                          <img
                            src={coverPreviewURL}
                            alt="Preview"
                            className="w-32 h-auto rounded shadow"
                          />
                        )}
                      </div>
                    </div>
                    <br />
                    {/* Artikel Categories Dropdown */}
                    <div className="min-w-full  bg-emerald-800 ">
                      <p className="text-white p-4">ARTIKEL KATEGORI </p>
                      <div>
                        <button
                          onClick={() => setShowDropdown(!showDropdown)}
                          className="text-white bg-teal-600 hover:bg-teal-900 focus:ring-4 m-2 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-teal-600 dark:hover:bg-teal-900 "
                          type="button"
                        >
                          {" "}
                          {selectedKategori
                            ? selectedKategori.Nama
                            : "pilih Kategori"}
                          {/* Seharusnya nanti {kategiriList} */}
                          <svg
                            className="w-2.5 h-2.5 ms-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 10 6"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="m1 1 4 4 4-4"
                            />
                          </svg>
                        </button>
                        {showDropdown && (
                          <div className="absolute mt-2 w-44 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                            <ul className="py-1 text-sm text-gray-700">
                              {kategoriList.map((kategori) => (
                                <li key={kategori.Kode}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedKategori(kategori);
                                      setShowDropdown(false);
                                    }}
                                    className="block w-full px-4 py-2 text-left hover:bg-blue-100"
                                  >
                                    {kategori.Nama}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                    <br />

                    <div className="min-w-full  bg-emerald-800 ">
                      <div>
                        <label className="p-3 m-3">Content</label>
                        <div>
                          <Tiptap onEditorReady={setEditor} />
                        </div>
                      </div>
                    </div>
                    <br />
                    {/* Artikel Additional Image */}
                    <div className="min-w-full  bg-emerald-800 ">
                      <h1 className="text-white p-4">Additional Images: </h1>
                      <div className="grid grid-cols-4 md:grid-cols-1 gap-4">
                        {additionalImage.map((img, index) => (
                          <div
                            key={index}
                            className="flex flex-row items-start gap-2"
                          >
                            <label className="cursor-pointer bg-teal-600 text-white p-2 rounded hover:bg-teal-900">
                              Upload Image #{index + 1}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;

                                  const previewUrl = URL.createObjectURL(file);

                                  setAdditionalImage(
                                    (prev): AddtionalImageType[] =>
                                      prev.map((img, i) =>
                                        i === index ? { file, previewUrl } : img
                                      )
                                  );
                                }}
                              />
                            </label>

                            {img.previewUrl && (
                              <div className="mt-2">
                                <img
                                  src={img.previewUrl}
                                  alt={`preview-${index}`}
                                  className="w-32 h-32 object-cover rounded shadow"
                                />
                                <p className="text-sm text-white-700 mt-1 text-center">
                                  {img.file?.name}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <br />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
