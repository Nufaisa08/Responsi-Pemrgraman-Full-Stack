let mahasiswa = [];
let editIndex = null;


document.getElementById("addBtn").addEventListener("click", function () {
    let nim = document.getElementById("nim").value;
    let nama = document.getElementById("nama").value;
    let prodi = document.getElementById("prodi").value;
    let angkatan = document.getElementById("angkatan").value;

    if (nim === "" || nama === "" || prodi === "" || angkatan === "") {
        alert("Semua field harus diisi!");
        return;
    }

    mahasiswa.push({ nim, nama, prodi, angkatan });
    renderTable();

    document.getElementById("nim").value = "";
    document.getElementById("nama").value = "";
    document.getElementById("prodi").value = "";
    document.getElementById("angkatan").value = "";
});

function renderTable() {
    let body = document.getElementById("dataBody");
    body.innerHTML = "";

    mahasiswa.forEach((mhs, i) => {
        let row = `
            <tr>
                <td>${i + 1}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.prodi}</td>
                <td>${mhs.angkatan}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="openEdit(${i})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteData(${i})">Hapus</button>
                </td>
            </tr>
        `;
        body.innerHTML += row;
    });
}

function deleteData(index) {
    if (confirm("Yakin ingin menghapus data?")) {
        mahasiswa.splice(index, 1);
        renderTable();
    }
}

function openEdit(index) {
    editIndex = index;

    let data = mahasiswa[index];
    document.getElementById("editNim").value = data.nim;
    document.getElementById("editNama").value = data.nama;
    document.getElementById("editProdi").value = data.prodi;
    document.getElementById("editAngkatan").value = data.angkatan;

    let modal = new bootstrap.Modal(document.getElementById("editModal"));
    modal.show();
}

document.getElementById("saveEdit").addEventListener("click", function () {
    mahasiswa[editIndex].nim = document.getElementById("editNim").value;
    mahasiswa[editIndex].nama = document.getElementById("editNama").value;
    mahasiswa[editIndex].prodi = document.getElementById("editProdi").value;
    mahasiswa[editIndex].angkatan = document.getElementById("editAngkatan").value;

    renderTable();

    let modalElement = document.getElementById("editModal");
    let modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();
});

$("#toggleSidebar").on("click", function () {
    $(".sidebar").toggleClass("active");
});
