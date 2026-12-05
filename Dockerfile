# Imagen base: servidor web nginx (versión ligera alpine)
FROM nginx:alpine

# Copia los archivos del sitio a la carpeta que nginx publica
COPY . /usr/share/nginx/html

# El contenedor escucha en el puerto 80
EXPOSE 80
