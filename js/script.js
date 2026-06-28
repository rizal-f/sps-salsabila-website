const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
	navbar.classList.toggle("active");
});

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach((link) => {
	link.addEventListener("click", () => {
		navbar.classList.remove("active");
	});
});

const whatsappForm = document.getElementById("whatsappForm");

whatsappForm.addEventListener("submit", function (event) {
	event.preventDefault();

	// Nomor Ibu Novi: 0896-9186-8775
	// Format WhatsApp wajib pakai kode negara, tanpa +, tanpa spasi, tanpa strip.
	const nomorAdmin = "6289691868775";

	const namaOrtu = document.getElementById("nama").value.trim();
	const namaAnak = document.getElementById("anak").value.trim();
	const pesanTambahan = document.getElementById("pesan").value.trim();

	const pesan = `Assalamu'alaikum Ibu Novi, saya ingin bertanya tentang pendaftaran SPS Salsabila.

Nama Orang Tua: ${namaOrtu || "-"}
Nama Anak: ${namaAnak || "-"}
Pesan: ${pesanTambahan || "-"}`;

	const whatsappUrl = `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesan)}`;

	window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});