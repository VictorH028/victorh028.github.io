var store = [{
        "title": "Como intalar localtunnel",
        "excerpt":"En esta oportunidad vamos a aprender como instalar localtunel en nuestra terminal sin errores Instalacion Paso 1: actualizar paquetes Ejecute el siguiente comando apt update &amp;&amp; apt upgrade -y Paso 2: Instalar termux-api Ahora debe asegurarse de que termux tenga acceso a las funciones de hardware de Android y Chrome....","categories": ["termux"],
        "tags": ["error","termux"],
        "url": "https://victorh028.github.io/install-localtunel/",
        "teaser":"https://victorh028.github.io/assets/images/localtunnel/icon-localtunnel.png"},{
        "title": "Alternativas para `ngrok`",
        "excerpt":"Ngrok es una aplicación desarrollada por Alan Shreeve , permite a los desarrolladores exponer sus servidores de desarrollo locales a Internet. Básicamente, crea un túnel a su servidor de desarrollo local y genera dos subdominios aleatorios en ngrok.com, uno http y otro con https pero en ocasiones tenemos problemas con...","categories": ["error"],
        "tags": ["termux"],
        "url": "https://victorh028.github.io/ngrok_alternativas/",
        "teaser":"https://victorh028.github.io/assets/images/ngrok/ngrok-blue.png"},{
        "title": "Alpine en termux",
        "excerpt":"Para tener corriendo Alpine en nuestro dispositivo vamos a nesecitar los siquiente. Con la finalidad de facilitar el uso de Termux y mantenerlo lo más similar posible a las distribuciones Linux @Ivam3 a realizado la adaptación al gestor de paquetes Advance Package. Puedes revisa el listado de todas las herramientas...","categories": ["termux","root"],
        "tags": ["termux","intalacion"],
        "url": "https://victorh028.github.io/Alpine/",
        "teaser":null},{
        "title": "Añadir carpeta a el PATH",
        "excerpt":"Cómo añadir carpetas a al PATH en Linux Para añadir una carpeta al PATH de Linux se usa el comando export: export PATH=$PATH:/home/usuario/ruta_a_la_carpeta_que_quiero_añadir Con esta orden le estamos diciento a export algo así: “oye comando, quiero que la variable PATH tenga todo que ya hay en ella, más la carpeta que te pongo despues de los dos puntos“…...","categories": ["notas"],
        "tags": ["termux","linux"],
        "url": "https://victorh028.github.io/path/",
        "teaser":"https://victorh028.github.io/assets/images/path/path_img.jpg"},{
        "title": "rootkit_termux",
        "excerpt":"Mini tutorial de idea para crear un rootkit para termux La idea principal es crear una biblioteca compartida en C para suplantar la funcion write del sistema. Utilizando LD_PRELOAD que contiene una lista de objetos compartidos ELF especificados por el usuario. Permite a los usuarios cargar estos objetos compartidos en...","categories": ["termux"],
        "tags": ["progracion","termux"],
        "url": "https://victorh028.github.io/rootkit-termux/",
        "teaser":"https://victorh028.github.io/assets/images/"},{
        "title": "shellcode-termux-arm",
        "excerpt":"bat $PREFIX/include/asm-generic/unistd.h .global _start .section .text _start: // set the frame pointer mov fp, sp // clear required registers eor x0, x0, x0 eor x1, x1, x1 eor x2, x2, x2 // create sockaddr_in struct sub sp, sp, #32 // Reservar espacio en la pila (32 bytes para alineación) str...","categories": ["assamble"],
        "tags": ["notas","termux"],
        "url": "https://victorh028.github.io/shellcode-termux/",
        "teaser":"https://victorh028.github.io/assets/images/"},{
        "title": "NotasAndroid_Termux",
        "excerpt":"Mis demonis en un solo lugar [!WARNING] [!NOTE] Mucho del mis imsobnios vine de la comunidad de @ivam3 y sus subcriptores Android Ingenieria Inversa desde Android *Apk utiles Developer assistant Mt manager Current Activity Programacion lenguajes C++ : [ 1 ] - [ 2 ] Java : [ 1 ]...","categories": ["Android"],
        "tags": ["notas","termux"],
        "url": "https://victorh028.github.io/android-termux-note/",
        "teaser":"https://victorh028.github.io/assets/images/"},{
        "title": "TermuxCTF",
        "excerpt":"Mucho gusto me presento soy usuario activo de la comunidad de ivam3 cindarela. Soy cubano y curso el primer año de ingeneniería software y opero bajo el alias de DemonHunter. [!NOTE] No te quedes con la duda de nada si no lo explico o no lo entiendes a buscalo en...","categories": ["termux","radare2"],
        "tags": ["analis","radare2","termux"],
        "url": "https://victorh028.github.io/termuxCTF/",
        "teaser":null},{
        "title": "Smali Learning",
        "excerpt":"Introducción a Smali Smali es la representación textual de los archivos DEX, que son ejecutados por la máquina virtual Dalvik (o ART en versiones más recientes de Android). Aprender Smali te permitirá: Modificar aplicaciones Android. Analizar el comportamiento de apps. Realizar parches o mejoras en apps existentes. Archivos a tener...","categories": [],
        "tags": [],
        "url": "https://victorh028.github.io/smali-learning/",
        "teaser":null},{
        "title": "x86-assembler-learning",
        "excerpt":"Compilado Entonces, primero, ¿qué es el código ensamblador? El código ensamblador es el código que el procesador realmente ejecuta en su computadora. Por ejemplo, tome un código C: #include &lt;stdio.h&gt; void main(void) { puts(\"Hello World!\"); } Ese código no se ejecutó. La cuestión es que el código se compila en código ensamblador, que...","categories": ["notas"],
        "tags": ["assembly","linux"],
        "url": "https://victorh028.github.io/learning-assambler/",
        "teaser":"https://victorh028.github.io/assets/images/"},{
        "title": "Nativa_c++_para_android",
        "excerpt":"Código en C++ para Android (JNI) En este ejemplo de cómo crear una biblioteca nativa en C++ para Android usando JNI (Java Native Interface). Incluye headers necesarios: jni.h para las funciones JNI string para manejo de strings en C++ Define una función nativa: La función Java_HolaMundo_stringFromJNI puede ser llamada desde...","categories": [],
        "tags": [],
        "url": "https://victorh028.github.io/Nativa_C++_para_android/",
        "teaser":null}]
