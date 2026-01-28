import { pasword, login, txtError, user, URL, btnCreate} from "./doom.js" ; 
import { newUser} from "./createUser.js";
 
async function logins(e) {
    e.preventDefault() ; 

    const userEnter = user.value ; 
    const paswEnter = pasword.value ; 
    try {
        const response = await fetch(
            `${URL}?user=${userEnter}&password=${paswEnter}` 
        ); 
        
        if (!response.ok) {
            throw new Error("error en el servidor"); 
        }

        const data = await response.json(); 
    
        if (data.length === 0 ) {
            txtError.textContent = "Usuario o contraseña incorrectos";
                setTimeout(() => (txtError.textContent = ""), 3000);
                return; 
        }
    
        const Usuario = data.id; 
        sessionStorage.setItem("usuario", JSON.stringify(Usuario))
        window.location.href = "./pages/menu.html"
    }catch(error) {
        console.error(error);
        alert("Error de conexion en el servidor")
    }
}

export function enter() {
    if (!login) return ; 
    login.addEventListener("submit", logins); 
    btnCreate.addEventListener("click",newUser )

}