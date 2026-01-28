import {login, URL} from "./doom.js" 


export function newUser(e){
    e.preventDefault() ; 
    login.innerHTML = `
    <h2 class="text-center mb-4">
        Crear usuario
      </h2>
      <!-- Email -->
      <div>
        <label class="form-label">Usuario</label>
        <input type="text" id="user" placeholder="Ingrese su usuario" class="form-control mb-2" required />
      </div>

      <!-- Password -->
      <div>
        <label class="block text-gray-700 font-medium mb-1">Crea tu contraseña</label>
        <input type="password" id="password" placeholder="••••••••" class="form-control mb-2" required />
      </div>
      <!-- Button -->
      <button type="submit" id="btn-succes" class="btn btn-primary w-100">
        registrate
      </button>
      `
      login.addEventListener("submit", createUser) 
} 

export async function createUser() {
    const usuario = document.getElementById("user").value ; 
    const passw = document.getElementById("password").value ;  
    const newUser = {
        user: usuario,
        password:  passw
    }
    try {
         const resCheck = await fetch(
                    `${URL}?nombre=${usuario}&password=${passw}` 
                ); 
                
                if (!resCheck.ok) {
                    throw new Error("error en el servidor"); 
                }
        
                const existe = await resCheck.json(); 
                
                if (existe.length > 0) {
                    alert("usuario ya registrado") ;
                    return; 
                }

                const response = await fetch(URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(newUser)
                }) 

                if (!response.ok) {
                    throw new Error("error en el servidor");
                }
                alert("Usuario creado con exito")
    }catch(Error) {
        console.error(error);
        alert("Error con la respuesta del servidor");
    }
}