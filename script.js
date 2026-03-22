const users = [
    { email: "admin123@gmail.com", pass: "123456", role: "admin" },
    { email: "employee123@gmail.com", pass: "123456", role: "employee" }
];

// صفحة تسجيل الدخول
if(document.getElementById("loginBtn")){
    document.getElementById("loginBtn").addEventListener("click", () => {
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const pass = document.getElementById("loginPass").value.trim();

        if(!email || !pass){
            alert("Veuillez saisir l'email et le mot de passe !");
            return;
        }

        const user = users.find(u => u.email.toLowerCase() === email && u.pass === pass);

        if(user){
            localStorage.setItem("currentUser", JSON.stringify(user));
            window.location.href = user.role === "admin" ? "admin.html" : "employee.html";
        } else {
            alert("Email ou mot de passe incorrect !");
        }
    });
}

// صفحة الموظف
if(document.getElementById("sendRequest")){
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if(!currentUser || currentUser.role !== "employee"){
        alert("Vous devez être connecté en tant qu'employé !");
        window.location.href = "login.html";
    }

    document.getElementById("sendRequest").addEventListener("click", () => {
        const nom = document.getElementById("nom").value.trim();
        const prenom = document.getElementById("prenom").value.trim();
        const service = document.getElementById("service").value;
        const type = document.getElementById("type").value;
        const start = document.getElementById("start").value;
        const end = document.getElementById("end").value;
        const reason = document.getElementById("reason").value.trim();
        const role = document.getElementById("role").value;

        if(!nom||!prenom||!service||!type||!start||!end||!role){
            alert("Veuillez remplir tous les champs !");
            return;
        }

        const requests = JSON.parse(localStorage.getItem("requests")) || [];
        requests.push({ nom, prenom, service, type, start, end, reason, role, status:"En attente" });
        localStorage.setItem("requests", JSON.stringify(requests));

        alert("Demande envoyée avec succès !");

        // إعادة تعيين الحقول
        document.getElementById("nom").value = "";
        document.getElementById("prenom").value = "";
        document.getElementById("service").selectedIndex = 0;
        document.getElementById("type").selectedIndex = 0;
        document.getElementById("start").value = "";
        document.getElementById("end").value = "";
        document.getElementById("reason").value = "";
        document.getElementById("role").selectedIndex = 0;
    });
}

// صفحة المدير
if(document.getElementById("box")){
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if(!currentUser || currentUser.role !== "admin"){
        alert("Vous devez être connecté en tant qu'admin !");
        window.location.href = "login.html";
    }

    function load(){
        const requests = JSON.parse(localStorage.getItem("requests")) || [];
        let html = "";

        requests.forEach((r,i) => {
            const color = r.status === "Accepté" ? "green" : r.status === "Refusé" ? "red" : "orange";
            html += `
            <div class="card">
                <p><strong>${r.nom} ${r.prenom}</strong></p>
                <p>Service : ${r.service}</p>
                <p>Rôle : ${r.role}</p>
                <p>Durée : ${r.start} → ${r.end}</p>
                <p>Motif : ${r.reason}</p>
                <p style="color:${color}; font-weight:bold;">${r.status}</p>
                <button onclick="ok(${i})">Accepter</button>
                <button onclick="no(${i})">Refuser</button>
            </div>`;
        });

        document.getElementById("box").innerHTML = html;
    }

    window.ok = function(i){
        const requests = JSON.parse(localStorage.getItem("requests")) || [];
        requests[i].status = "Accepté";
localStorage.setItem("requests", JSON.stringify(requests));
        load();
    }

    window.no = function(i){
        const requests = JSON.parse(localStorage.getItem("requests")) || [];
        requests[i].status = "Refusé";
        localStorage.setItem("requests", JSON.stringify(requests));
        load();
    }

    load();
}
