Nivel 5 

5 · Costo  |  Tabla de costo en el README  |	Big O de cada función de los niveles 2 y 3, con una frase que lo justifique
5 · Costo  |  Contador de pasos            |    Cuántos pasos dan recurrentesLento y recurrentesRapido con sus datos.

Primero definiremos que es un Big O
El Big O, es una manera de saber que tanto esfuerzo, toca hacer para obtener un resultado. 
Si tenemos una lista de nombres, ordenados en alfabeto, y voy a buscar el nombre ximena, tengo 3 opciones, empiezo desde arriba
a,b,c,d...Ó desde abajo z,y,x.... (pasando por cada uno de los nombre de esta lista en cada letra). 
Big O(n) - lineal, sea que comience en la parte superior o inferior. 

Tambien filtrar por Caracteristicas (empieza por X "ir directo al grupo/índice de la letra X") buscar directamente dentro de los nombres que tengan X. 
Xilofono
xiro
ximena --> encontrado
xisto
Big O(1) - Buscar partiendo de un indice o directriz 

Big O(n2) - habría que ver cuantas veces esta el nombre ximena y al tener varios ya se le imparte una caracteristica adicional (una letra adicional) lo que multiplica el trabajo de manera exponencial segun el numero de datos, recordando que este va por filas lineales. 


Big O(\log n) - Divide la fila a la mitad, para que reduzca el esfuerzo, 

Big O(n \log n) - Linearítmico: - Divide la lista, y la redistribuye (sort) de manera lo busca ordenar segun otro dato que se tenga (tal vez cantidad de letras, quien entró primero o de ultimo, apellido). 
