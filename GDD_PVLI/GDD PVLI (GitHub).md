# **"PSY: PURRS AND CRAFTS"**

#

# **UROBOROS STUDIOS**

Equipo de desarrollo:

Celia García Riaza Carmen Rosino Vílchez

Diego Martín Gutiérrez Hao Zheng

**Índice**

[**"PSY: PURRS AND CRAFTS" 1**](#psy-purrs-and-crafts-)

[1\. Descripción general 3](#1-descripción-general)

[2\. Objetivo del juego 3](#2-objetivo-del-juego)

[3\. Mecánicas 3](#3-mecánicas)

[3.1. Mecánicas de construcción 3](#31-mecánicas-de-construcción)

[3.1.1. Crafteo 3](#311-crafteo)

[3.1.2. Inventario 5](#312-inventario)

[3.2. Mecánicas de supervivencia 5](#32-mecánicas-de-supervivencia)

[3.2.1. Aura 5](#321-aura)

[● Estadísticas de combate 5](#estadísticas-de-combate)

[● Estadísticas de supervivencia 6](#estadísticas-de-supervivencia)

[3.2.2. Tiempos del día 6](#322-tiempos-del-día)

[3.2.3. Muerte 6](#323-muerte)

[3.2.4. Enemigos 6](#-324-enemigos)

[● Perros 7](#perros)

[● Fantasmas 7](#fantasmas)

[● Cucarachas 7](#cucarachas)

[3.2.5. Combate 8](#325-combate)

[4\. Bucle de juego 8](#4-bucle-de-juego)

[5\. Personaje principal 8](#5-personaje-principal)

[6\. Mapa 9](#6-mapa)

[7\. Controles 11](#7-controles)

[8\. HUD y cámara 12](#8-hud-y-cámara)

[9\. Referencias 12](#9-referencias)

## **1\. Descripción general**

\-Historia: una ciudad fue arrasada por una catástrofe, dejándola completamente desolada y sin ningún alma a la vista. No obstante, un gato (Psy) sobrevivió gracias a su inconmensurable aura. Ahora busca sobrevivir por su cuenta, reconstruyendo su entorno con valentía.

\-Concepto: el juego se desarrollará para un entorno web y con gráficos en 2D (top down) y con arte pixel art.

\-Géneros del juego: se trata de un juego de un solo jugador de acción, supervivencia y construcción.

## **2\. Objetivo del juego**

El juego no posee un final definido, es decir, no hay un punto en el que acaba, sino que está pensado para ser muy rejugable.

El final del contenido de juego se alcanza cuando el jugador ha subido al nivel máximo todas las salas, momento en el que aparecerá la escena de fin de juego.

## **3\. Mecánicas**

## **3.1. Mecánicas de construcción**

### **3.1.1. Crafteo**

Para desbloquear el crafteo basta con construir las salas que permiten desbloquear interfaces de crafting que son la cocina (para comida) y el taller (para objetos y materiales).

Cuando se quiera fabricar algo se abre la interfaz de crafteo y aparecerán en gris las recetas que no se puedan hacer por falta de materiales y en verde las que sí se puedan. Basta con clicar sobre una receta verde para crear el objeto deseado, éste se guardará inmediatamente en el inventario a no ser que éste esté lleno, en este caso aparecerá un mensaje de "inventario lleno".

\-Interfaz de crafteo del taller:

![](images/image1.png)

![](images/image2.png)

\-Interfaz del crafteo de salas:

![](images/image3.png)

\-Interfaz del crafteo de la cocina:

![](images/image4.png)

A la derecha aparece el inventario del jugador y a la izquierda los objetos cuya receta se ha desbloqueado. En el lado izquierdo se podrá hacer scroll.

- **Construcción de la base:**

En la ciudad el jugador dispondrá de una zona en la que podrá construir unas salas en el lugar en los lugares en el que se indica, esta base también será el lugar donde volverá a aparecer al morir. Para construir una sala el jugador solo tendrá que abrir el menú para construir las salas y podrá hacer las que aparecen en verde. Cada sala solo se puede construir una vez.

Listado de salas:

- **Cocina**: será una habitación en donde se podrá acceder al crafteo de comida. Conforme se vaya subiendo de nivel se desbloquean más recetas.
- **Dormitorio**: será una habitación en donde el jugador podrá dormir en una cama para recargar su barra de descanso. Conforme se va mejorando, cada nivel aumentará más la cantidad de descanso que recupera la cama.
- **Taller**: será la habitación en donde estén todos los bancos de trabajo, utilizando un banco de trabajo en esta habitación permitirá hacer objetos como herramientas, espadas, armaduras, etc. Mejorando esta sala hace que se desbloqueen más recetas.
- **Baño**: habitación que sirve para recargar el medidor de higiene, mejorar esta sala resultará en recuperar una mayor cantidad de puntos de higiene al usar el baño.
- **Almacén**: sala para guardar objetos y materiales. Conforme se vaya mejorando esta habitación mayor capacidad tendrá el cofre de almacenamiento.
- **Armería**: sala para mejorar los stats con orbes de aura que sueltan los enemigos al morir.

Base inicial:

![](images/image5.png)

Imagen de las salas:

![](images/image6.png)

####

#### **Recetas de salas**

**Taller**:

- Lv.1: 6 de piedra, 15 de madera.
- Lv.2: 5 de metal, 5 de hierro.
- Lv.3: 10 colmillos, 1 pico.

**Cocina**:

- Lv.1: 10 de metal, 1 de hierro.
- Lv.2: 5 de hierro, 2 cubos de agua.
- Lv.3: 10 de hierro, 1 sartén.

**Dormitorio**:

- Lv.1: 10 de madera, 5 de tela.
- Lv.2: 10 de tela, 5 de paja.
- Lv.3: 15 de paja, 1 almohada.

**Baño**:

- Lv.1: 8 de piedra, 12 de arcilla.
- Lv.2: 15 de piedra, 5 de cerámica.
- Lv.3: 15 de cerámica, 1 bañera.

**Almacén**:

- Lv.1: 15 de madera, 10 de piedra.
- Lv.2: 20 de madera, 5 de metal.
- Lv.3: 25 de madera, 10 de metal.

**Armería**:

- Lv.1: 5 de piedra, 5 ladrillos.
- Lv.2: 10 ladrillos, 5 de metal.
- Lv.3: 15 ladrillos, 1 yunque.
- **Listado de materias primas:**
- Madera: se obtiene de los árboles.
- Piedra: se obtiene de montículos de piedras.
- Ladrillo: se obtiene de edificios derribados.
- Agua: se obtiene del lago.
- Carbón: se obtiene en cofres o en la ciudad y la zona nevada.
- Colmillos, piel y carne: se obtienen al derrotar perros.
- Paja: se obtiene de los hierbajos secos de la zona del lago.
- Semillas: se obtiene de cofres esparcidos en las zonas.
- Hierro: se obtiene en la zona radiactiva y en cofres.
- Tela: se puede obtener al derrotar fantasmas.
- Metal: se puede obtener al derrotar cucarachas.
- **Listado de objetos para construir:**

Aquellos que sean herramientas tendrán una durabilidad, es decir, mientras el jugador las usa se irán debilitando, eventualmente rompiéndose y el jugador tendrá que hacer otras nuevas.

- Espada de piedra: 2 de madera, 6 de piedra.
- Espada de hierro: 2 de madera, 6 de hierro.
- Espada de metal: 2 de madera, 6 de metal
- Armadura de hierro: 10 de hierro, 3 pieles.
- Armadura de metal: 10 de metal, 3 pieles.
- Armadura de hielo: 10 de hielo, 3 pieles.
- Metal : 1 carbón, 2 hierro.
- Antorcha: 1 madera, 1 carbón.
- Pico de piedra: 4 madera, 3 piedra.
- Hacha de piedra: 4 madera, 6 piedra.
- Pala de piedra: 4 madera, 4 piedra.
- Pico de hierro: 4 madera, 3 hierro.
- Hacha de hierro: 4 madera, 6 hierro.
- Pala de hierro: 4 madera, 4 hierro.
- Cerámica: 5 de arcilla.
- Tela: 4 algodón, 6 de paja.
- Almohada: 10 de tela, 15 algodón.
- Sartén: 5 piedra, 5 hierro.
- Bañera: 15 cerámica.
- Yunque: 15 metal.
- Cubo: 2 hierro.

### **3.1.2. Inventario**

Los objetos en el inventario se organizan por slots, en cada slot hay un tipo distinto de recurso (ej: un slot tiene piedra y otro carne) y cada slot tendrá una capacidad máxima de objetos. El inventario tendrá un tamaño de 4 x 4.

![](images/image7.png)

### **3.2. Mecánicas de supervivencia**

### **3.2.1. Aura**

El aura será la mecánica que actuará como la vida del personaje, este se disminuye al recibir daño de los enemigos y afecta a tus estadísticas base, es decir, cuanto menos aura posees, más débil eres.

### **Estadísticas de combate**

El jugador dispondrá de diferentes estadísticas base, estos tendrán unos valores iniciales que podrán aumentar dependiendo del equipamiento que se encuentre el jugador o sus compras en la armería o disminuir dependiendo del valor de las estadísticas de supervivencia.

Las estadísticas base se comprenden en:

- **Ataque**: el daño que haces a los enemigos.
- **Defensa**: reduce el daño que recibe el jugador.
- **Velocidad**: determina la rapidez de movimiento.
- **Velocidad de ataque**: veces que el jugador puede atacar en un instante.
- **Recuperación del aguante**: cuando el jugador está cansado por haber corrido mucho el tiempo que tarda en recuperar ese aguante.

### **Estadísticas de supervivencia**

Estas estadísticas son las que el jugador deberá encargarse de mantener altas si no quiere perder vida o sufrir desventajas en su experiencia de juego.

Éstas son:

- Hambre: si Psy está mucho tiempo sin comer éste perderá vida poco a poco por desnutrición.
- Sueño: si Psy tiene mucho sueño su velocidad se reducirá. Solo se puede dormir si el medidor está un cuarto lleno o menos.
- Higiene: mientras más sucio esté Psy su defensa bajará; además de afectar al inventario, pues éste comenzará a llenarse de pulgas.
- Vida: cantidad de aura que posee Psy, y ésta llega a 0 el personaje muere. Se recupera comiendo o durmiendo.
- Stamina: permite a Psy correr. Si ésta llega a 0 Psy se cansará y el jugador deberá esperar a que se recargue de nuevo para poder correr.

### **3.2.2. Tiempos del día**

En cada tiempo del día (mañana, tarde y noche) hay distintos eventos que solo pueden suceder durante ese periodo del día.

- **Mañana:** al recolectar materiales hay un 50% de probabilidad de recibir el doble.
- **Tarde:** será un periodo sin ningún evento especial.
- **Noche:** aparecen los enemigos del tipo fantasma, lo cual hace más peligroso salir de la base.

### **3.2.3. Muerte**

Cuando el jugador se muere reaparece en la base y puede ir a por su inventario, el cual se encontrará en el sitio donde murió dentro de una lápida en el mapa, pero si vuelve a morir antes de recuperar sus objetos estos desaparecen y son irrecuperables.

### **3.2.4. Enemigos**

Todos los enemigos del juego, aunque cada uno tiene una probabilidad de soltar materiales propios, aunque todos ellos son capaces de soltar orbes de aura, que sirven para fortalecer las estadísticas de Psy en la armería (éstos no se almacenarán en el inventario, pero se puede consultar en las estadísticas).

### **Perros**

Son el enemigo principal del juego, aparecerán en todas las zonas del mapa salvo en la zona radiactiva.

| Cantidad de vida                       | 150          |     |
| -------------------------------------- | ------------ | --- |
| Defensa                                | 12           |     |
| ---                                    | ---          | --- |
| Ataque                                 | 20           |     |
| ---                                    | ---          | --- |
| Velocidad                              | 120          |     |
| ---                                    | ---          | --- |
| Objetos que puede dejar y probabilidad | Carne        | 60% |
| ---                                    | ---          | --- |
|                                        | Piel         | 15% |
| ---                                    | ---          | --- |
|                                        | Colmillos    | 20% |
| ---                                    | ---          | --- |
|                                        | Orbe de aura | 5%  |
| ---                                    | ---          | --- |

### **Fantasmas**

Son los espíritus de los gatos que no se pudieron salvar que atormentan a Psy durante la noche, aparecen en todas las zonas del juego. Serán enemigos muy fuertes lo cual obstaculiza la exploración del entorno.

| Cantidad de vida                       | 300                 |     |
| -------------------------------------- | ------------------- | --- |
| Defensa                                | 20                  |     |
| ---                                    | ---                 | --- |
| Ataque                                 | 40                  |     |
| ---                                    | ---                 | --- |
| Velocidad                              | 150                 |     |
| ---                                    | ---                 | --- |
| Objetos que puede dejar y probabilidad | Espada de espíritus | 5%  |
| ---                                    | ---                 | --- |
|                                        | Tela                | 20% |
| ---                                    | ---                 | --- |
|                                        | Orbe de aura        | 45% |
| ---                                    | ---                 | --- |

### **Cucarachas**

Estos enemigos son exclusivos a la zona radiactiva y serán de los enemigos más poderosos de todo el juego. No son capaces de salir de su zona.

| Cantidad de vida                       | 500                   |     |
| -------------------------------------- | --------------------- | --- |
| Defensa                                | 60                    |     |
| ---                                    | ---                   | --- |
| Ataque                                 | 25                    |     |
| ---                                    | ---                   | --- |
| Velocidad                              | 120                   |     |
| ---                                    | ---                   | --- |
| Objetos que puede dejar y probabilidad | Armadura de cucaracha | 5%  |
| ---                                    | ---                   | --- |
|                                        | Metal                 | 20% |
| ---                                    | ---                   | --- |
|                                        | Orbe de aura          | 30% |
| ---                                    | ---                   | --- |

###

### **3.2.5. Combate**

El combate se desarrolla en el mundo de juego a tiempo real, en el que los enemigos se moverán libremente por el mapa cada uno con una zona de patrulla establecida anteriormente, si el jugador entra en este área, el enemigo comenzará a perseguir a Psy.

A la hora de entrar en combate, Psy tendrá que derrotar enemigos mediante el uso de espadas que irá recolectando a lo largo del juego mediante el crafteo. Para utilizar las espadas, Psy tendrá que tenerlas equipadas y tendrá que darle a la tecla correspondiente al ataque para poder hacer daño a los enemigos.

En el caso de que el jugador no disponga de un arma, podrá defenderse utilizando las garras (cuando no tiene nada equipado), aunque esto hará menos daño que las espadas.

## **4\. Bucle de juego**

![](images/image8.png)

## **5\. Personaje principal**

Como se ha comentado en el apartado 1, el jugador controlará a un gato a lo largo del juego. Éste posee, además de unas estadísticas de combate y supervivencia, las primeras son ataque, defensa, velocidad y las últimas vida, stamina, hambre, sueño e higiene.

| Cantidad de vida inicial    | 100       |     |
| --------------------------- | --------- | --- |
| Puntos de stamina iniciales | 5         |     |
| ---                         | ---       | --- |
| Sueño                       | 100       |     |
| ---                         | ---       | --- |
| Hambre                      | 100       |     |
| ---                         | ---       | --- |
| Higiene                     | 100       |     |
| ---                         | ---       | --- |
| Stats iniciales de combate  | Ataque    | 15  |
| ---                         | ---       | --- |
|                             | Defensa   | 15  |
| ---                         | ---       | --- |
|                             | Velocidad | 200 |
| ---                         | ---       | --- |

## **6\. Mapa**

- **Ciudad**: será la primera zona del juego y en donde la base estará ubicada. Aquí se encuentra el Mercadona, sitio donde conseguir comida para sobrevivir, y la caja de cartón, donde podrás dormir 10 veces al día (desaparecerá cuando se construya el dormitorio).

![](images/image9.png)

![](images/image10.png)

- **Zona radioactiva**: será la zona más peligrosa de todo el juego, además de habitar a los enemigos más peligrosos, el mapa tendrá ríos de líquido radiactivo que hará daño progresivo al jugador mientras entre en contacto con él.

![](images/image11.png)

- **Lago**: será la zona del juego más abundante en agua y naturaleza (árboles, lago y plantas), se podrá recolectar agua y bañarse en el lago.

![](images/image12.png)![](images/image13.png)

- **Zona nevada**: lugar que cuenta con metales en menor cantidad que la zona radiactiva además de hielo.

**![](images/image14.png)**

## **7\. Controles**

- Movimiento de personaje: WASD.
- Correr: LSHIFT.
- Ver estadísticas: TAB.
- Interactuar: F.
- Atacar/Acción con herramienta/Elegir una herramienta o comer con el inventario abierto: clic izquierdo.
- Abrir inventario: E.
- Menú de pausa: espacio.
- Guardar partida: G.

## **8\. HUD y cámara**

En el HUD aparecerá la barra de vida (aura) y de stamina en detalle a lo largo de toda la experiencia de juego.

Las otras estadísticas, tanto las de supervivencia como las de ataque, se mostrarán gráficamente, y cuando se presiona la tecla tab, se mostrarán en detalle. Por ejemplo, si la defensa se disminuye por culpa de una mala higiene, en las estadísticas en detalle se indicará cuánto se ha disminuido, por ejemplo, si se ha reducido un 20% en la defensa pondrá: "x0,8". Las estadísticas de supervivencia se muestran en porcentajes.

- HUD:

![](images/image15.png)

Como se mencionó en el primer apartado, la vista de la cámara el top-down. Además, ésta seguirá al jugador en todo momento y se encontrará bastante alejada del jugador, para que éste pueda observar correctamente los alrededores mientras explora.

## **9\. Referencias**

- **"Don't Starve":** juego de supervivencia y terror, sobre él tomamos como inspiración las estadísticas de supervivencia y el modelo de recolección de materiales.
- **"Dragon Quest Builders":** juego de rol y construcción, de él nos basamos en el modelo de construcción de la base.
- **"Minecraft":** videojuego de construcción, del cual nos basamos para la exploración del mapa y el sistema de crafteo.