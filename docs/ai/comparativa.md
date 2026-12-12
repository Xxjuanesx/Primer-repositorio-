# COMPARATIVA

Entiendo que acá vamos a comparar prompts y resulados/

Los criterios de el primer prompt que he creado son:

1. Debe dejar claro para que sirve cada comando.
2. Debe ser sencillo leer el texto.
3. En caso de usar palabras tecnicas debe explicarlas justo despues de decirlas.
4. Los textos no deben ser demasiado largos asi que se les pone un limite de 5 o 6 líneas."Aclaración escrita después de ver los resultados" En cuanto a líneas me refiero a reglones seguidos y el limite aplica a cada explicación y no por toda la respuesta.

## CHATGPT

```
¡Perfecto! Vamos a aprender Git desde cero, sin dar por hecho que sabes nada.

Primero, quédate con esta idea: **Git guarda el historial de los cambios que haces en tu proyecto.** Así puedes controlar qué has modificado y compartirlo con otros.

### **Los 3 comandos que necesitas entender**

**1.&#x20;**`git add`**&#x20;– Preparar cambios**

Seleccionas los archivos que quieres guardar en la próxima versión.

- No guarda los cambios definitivamente.
- Los deja preparados para el siguiente paso.

**2.&#x20;**`git commit`**&#x20;– Guardar cambios**

Guarda una versión de los cambios que has preparado con `git add`.

- Es como hacer una fotografía de tu proyecto.
- Puedes añadir un mensaje para recordar qué has cambiado.

**3.&#x20;**`git push`**&#x20;– Subir cambios**

Envía tus versiones guardadas a GitHub (o al servidor remoto).

- Así tus compañeros pueden ver tus cambios.
- También tendrás esos cambios disponibles en GitHub.

**4.&#x20;**`git pull`**&#x20;– Descargar cambios**

Descarga los cambios que otras personas han subido y los integra en tu proyecto.

\- Por ejemplo, si un compañero modifica un archivo y hace `push`, tú puedes recibir sus cambios con `pull`.

### **El proceso completo**

1\. Preparar

`git add .`

Seleccionar todos los cambios

2\. Guardar

`git commit -m "Mi cambio"`

Crear una versión guardada

3\. Compartir

`git push`

Enviar los cambios a GitHub

**Mi recomendación:** no intentes memorizar los comandos todavía. Lo importante es entender qué ocurre detrás de cada uno.

Vamos a hacerlo poco a poco, utilizando tu propio repositorio y practicando desde VS Code.
```

## CLAUDE

```

- **`git add`**: marca los archivos que quieres incluir en tu próximo *commit* (una "foto" guardada de tus cambios). Todavía no se guarda nada, solo los dejas preparados.
- **`git commit`** (el paso que falta entre medias): crea esa "foto" con los archivos preparados. Sin él, `git push` no tiene nada que enviar.
- **`git push`**: envía tus *commits* al *repositorio remoto* (la copia del proyecto en internet, por ejemplo GitHub) para que los vean los demás.
- **`git pull`**: descarga los cambios nuevos del remoto y los une con tu copia local (la carpeta de tu PC).

Si me cuentas qué error te sale, te ayudo a entenderlo.

```

## TABLA COMPARATIVA

| Criterio | ChatGpt     | Claude      |
|----------|-------------|-------------|
| Claridad | Sí          | Sí          |
| Sencillez| Sí          | Sí          |
|Tecnicismo| No          | No          |
| Longitud | Sí          | Sí          |

Tecnicismo: Considero que Chatgpt no explico algunos tecnicismos como integrar, servidor remoto sin explicarlas despues y claude por otro lado tampoco explico que es GitHub

Longitud: La explicación mas larga de chatgpt tuvo dos reglones seguidos y la de claude igual.
