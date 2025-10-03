// Ejercio 3
async function obtenerTitulosDePosts(): Promise<string[]> {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts");
    
        // Verificamos si la respuesta fue exitosa
        if (!respuesta.ok) {
          throw new Error(`Error en la petición: ${respuesta.status}`);
        }
    
        const datos = await respuesta.json();
    
        // Extraemos solo los títulos
        const titulos: string[] = datos.map((post: { title: string }) => post.title);
    
        return titulos;
      } catch (error) {
        // Propagamos el error para que pueda manejarse en el .catch
        throw new Error(`No se pudieron obtener los posts: ${(error as Error).message}`);
      }
  }
   
  // Ejemplo de uso:
  obtenerTitulosDePosts()
    .then(titulos => {
      console.log(`Títulos de los posts: ${titulos}`);
    })
    .catch(error => {
      console.error(`Error al obtener los títulos: ${error}`);
    });
   
  // Ejemplo con async/await (opcional, para practicar):
  async function ejecutarObtenerTitulos() {
    try {
      const titulos = await obtenerTitulosDePosts();
      console.log(`Títulos de los posts (con async/await): ${titulos}`);
    } catch (error) {
      console.error(`Error al obtener los títulos (con async/await): ${error}`);
    }
  }
   
  ejecutarObtenerTitulos();