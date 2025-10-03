// Ejercio 3
async function obtenerTitulosDePosts(): Promise<string[]> {
    try {
      const titulo = await fetch("https://jsonplaceholder.typicode.com/posts");
      
      if (!titulo.ok) {
        throw new Error(`Error en la petición: ${titulo.status}`);
      }
  
      const data = await titulo.json();
      
      const titulos: string[] = data.map((post: { title: string }) => post.title + "\n");
  
      return titulos;
    } catch (error) {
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