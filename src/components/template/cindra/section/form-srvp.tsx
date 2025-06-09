import AnimatedContent from "@/components/animation/animated-content";
import React from "react";
import { Cindra } from "@/types/cindra";
import toast from "react-hot-toast";
export default function FormSrvp() {
  const [data, setData] = React.useState<Cindra[]>([]);
  const [formData, setFormData] = React.useState({
    nama_tamu: "",
    ucapan: "",
  });
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/cindra");
      const data = await response.json();
      setData(data.data as Cindra[]);
    };
    fetchData();
  }, []);

  const handleSend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/api/cindra", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      // Update data dengan item baru secara realtime
      if (result.data && result.data.length > 0) {
        const newItem = result.data[0];
        setData((prevData) => [newItem, ...prevData]);
      }

      setFormData({
        nama_tamu: "",
        ucapan: "",
      });

      toast.success("Berhasil mengirim ucapan");
    } catch (error) {
      console.log(error);
      toast.error("Gagal mengirim ucapan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-14">
      <AnimatedContent duration={1.5} direction="vertical" distance={100}>
        <h1 className="font-britany text-[30px] text-center">
          Harapan Penikahan
        </h1>
      </AnimatedContent>

      <form onSubmit={handleSend} className="mt-10 space-y-5">
        <AnimatedContent duration={1.5} direction="vertical" distance={100}>
          <input
            onChange={(e) =>
              setFormData({ ...formData, nama_tamu: e.target.value })
            }
            value={formData.nama_tamu}
            type="text"
            required
            id="nama"
            placeholder="Nama"
            className="bg-white/60 rounded-lg px-3 py-3 w-full font-wallyoz text-[15px]"
          />
        </AnimatedContent>

        <AnimatedContent duration={2} direction="vertical" distance={100}>
          <textarea
            onChange={(e) =>
              setFormData({ ...formData, ucapan: e.target.value })
            }
            value={formData.ucapan}
            required
            placeholder="Sampaikan doa mu"
            rows={4}
            className="bg-white/60 rounded-lg px-3 py-3 w-full font-wallyoz text-[15px]"
          />
        </AnimatedContent>

        <AnimatedContent duration={2.5} direction="vertical" distance={100}>
          <button
            disabled={loading}
            className="font-wallyoz text-[15px] font-medium border border-black px-6 py-1 rounded-xl"
          >
            {loading ? "Sending" : "Send"}
          </button>
        </AnimatedContent>
      </form>

      <AnimatedContent duration={1.5} direction="vertical" distance={100}>
        <div className="mt-6 max-h-80 overflow-y-auto space-y-4">
          {data?.map((item) => (
            <div
              key={item.id}
              className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader"
            >
              <h1 className="text-[20px]  font-semibold line-clamp-2">
                {item.nama_tamu}
              </h1>

              <p className="text-[15px]">
                {new Date(item.created_at)
                  .toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                  })
                  .replace(",", ",")}
              </p>

              <p className="text-[15px]">{item.ucapan}</p>
            </div>
          ))}
        </div>
      </AnimatedContent>
    </div>
  );
}
