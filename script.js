async function loadCV() {
  try {
    const response = await fetch("data/cv.json");
    if (!response.ok) throw new Error("Tidak dapat mengambil data CV.");
    const cv = await response.json();

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value !== undefined && value !== null) el.textContent = value;
    };

    setText("name", cv.nama);
    setText("description", cv.deskripsi);
    setText("footer-name", cv.nama);
    setText("organization-name", cv.organisasi?.nama);
    setText("organization-role", cv.organisasi?.jabatan);
    setText("organization-period", cv.organisasi?.periode);
    setText("dream-title", cv.cita_cita?.judul);
    setText("dream-description", cv.cita_cita?.deskripsi);

    const personalInfo = [
      ["NIM", cv.nim],
      ["Nama lengkap", cv.nama],
      ["Tempat, tanggal lahir", `${cv.tempat_lahir}, ${cv.tanggal_lahir}`],
      ["Alamat", cv.alamat],
      ["Nomor telepon", cv.telepon],
      ["Email", cv.email]
    ];
    document.getElementById("personal-info").innerHTML = personalInfo.map(([label, value]) =>
      `<div class="info-item"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>`
    ).join("");

    document.getElementById("education-list").innerHTML = (cv.pendidikan || []).map(item =>
      `<div class="timeline-item"><span class="timeline-year">${escapeHTML(item.tahun)}</span><div><h3>${escapeHTML(item.sekolah)}</h3><p>${escapeHTML(item.keterangan)}</p></div></div>`
    ).join("");

    document.getElementById("hobbies").innerHTML = (cv.hobi || []).map(hobby =>
      `<span>${escapeHTML(hobby)}</span>`
    ).join("");

    if (cv.email) {
      const emailLink = document.getElementById("email-link");
      emailLink.href = `mailto:${cv.email}`;
      emailLink.innerHTML = `${escapeHTML(cv.email)} <span>↗</span>`;
    }
    if (cv.telepon) {
      const phoneLink = document.getElementById("phone-link");
      phoneLink.href = `tel:${cv.telepon}`;
      phoneLink.innerHTML = `${escapeHTML(cv.telepon)} <span>↗</span>`;
    }

    if (cv.foto) {
      const portrait = document.getElementById("portrait");
      const image = new Image();
      image.onload = () => {
        portrait.style.backgroundImage = `url("${cv.foto}")`;
        portrait.classList.add("has-photo");
        portrait.querySelector(".portrait-initials").hidden = true;
        portrait.querySelector(".portrait-caption").hidden = true;
      };
      image.src = cv.foto;
    }
  } catch (error) {
    console.error(error);
    console.warn("Konten awal tetap ditampilkan. Pastikan dijalankan melalui server lokal atau GitHub Pages.");
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

document.getElementById("year").textContent = new Date().getFullYear();
loadCV();
