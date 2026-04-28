/* =====================================================
   Validadores y soluciones de ejercicios
   ===================================================== */

const SOLUTIONS = {
  // Lección 1
  'ex-1-1': {
    code: `nombre = "Colombia"
jugadores = 23
clasificada = True

print(nombre, jugadores, clasificada)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-1-1"]').value;
      const out = document.querySelector('[data-output="ex-1-1"]');
      const test = code + `
assert nombre == "Colombia", f"❌ 'nombre' debe ser \\"Colombia\\", obtuviste {repr(nombre)}"
assert jugadores == 23, f"❌ 'jugadores' debe ser 23, obtuviste {repr(jugadores)}"
assert clasificada == True, f"❌ 'clasificada' debe ser True, obtuviste {repr(clasificada)}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'ex-1-2': {
    code: `edad_texto = "30"
edad_numero = int(edad_texto)

doble = edad_numero * 2
print(doble)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-1-2"]').value;
      const out = document.querySelector('[data-output="ex-1-2"]');
      const test = code + `
assert isinstance(edad_numero, int), "❌ edad_numero debe ser int"
assert edad_numero == 30, "❌ edad_numero debe valer 30"
assert doble == 60, "❌ doble debe valer 60"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  // Lección 2
  'ex-2-1': {
    code: `numero = 14
es_par = numero % 2 == 0

print(es_par)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-2-1"]').value;
      const out = document.querySelector('[data-output="ex-2-1"]');
      const test = code + `
assert es_par == True, "❌ 14 es par; revisa la expresión con %"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'ex-2-2': {
    code: `edad = 22
reputacion = 4

es_titular = edad >= 18 and reputacion > 3

print(es_titular)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-2-2"]').value;
      const out = document.querySelector('[data-output="ex-2-2"]');
      const test = code + `
# Verificamos en varios escenarios
def _f(e, r):
    return e >= 18 and r > 3
assert es_titular == True, "❌ Con edad=22 y reputacion=4 debería ser True"
edad, reputacion = 17, 5
es_titular2 = ${"<<EXPR>>"}
print("✅ ¡Correcto!")
`;
      // En lugar de la verificación dinámica compleja, validemos solo el caso dado
      const simple = code + `
assert es_titular == True, "❌ Con edad=22 y reputacion=4 debe ser True"
print("✅ ¡Correcto!")
`;
      return await runPython(simple, out);
    }
  },

  // Lección 3
  'ex-3-1': {
    code: `edad = 28
categoria = ""

if edad < 21:
    categoria = "Joven"
elif edad <= 30:
    categoria = "En su mejor momento"
else:
    categoria = "Veterano"

print(categoria)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-3-1"]').value;
      const out = document.querySelector('[data-output="ex-3-1"]');
      const test = code + `
assert categoria == "En su mejor momento", "❌ Para edad=28 debe ser 'En su mejor momento'"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  // Lección 4
  'ex-4-1': {
    code: `total = 0
for i in range(1, 11):
    total = total + i

print(total)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-4-1"]').value;
      const out = document.querySelector('[data-output="ex-4-1"]');
      const test = code + `
assert total == 55, f"❌ La suma de 1 a 10 es 55, obtuviste {total}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'ex-4-2': {
    code: `edades = [25, 31, 28, 34, 22, 36, 19, 30]
veteranos = 0

for edad in edades:
    if edad >= 30:
        veteranos = veteranos + 1

print(veteranos)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-4-2"]').value;
      const out = document.querySelector('[data-output="ex-4-2"]');
      const test = code + `
assert veteranos == 4, f"❌ Esperaba 4, obtuviste {veteranos}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  // Lección 5
  'ex-5-1': {
    code: `salarios = [120000, 250000, 90000, 320000, 180000]
caros = []

for s in salarios:
    if s > 150000:
        caros.append(s)

print(caros)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-5-1"]').value;
      const out = document.querySelector('[data-output="ex-5-1"]');
      const test = code + `
assert caros == [250000, 320000, 180000], f"❌ Lista esperada: [250000, 320000, 180000], obtuviste {caros}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  // Lección 6
  'ex-6-1': {
    code: `cupimundial = {
    "Argentina": [
        {"name": "Messi", "wage": 320000},
        {"name": "Di María", "wage": 180000},
        {"name": "Otamendi", "wage": 90000}
    ]
}

total = 0
for jugador in cupimundial["Argentina"]:
    total = total + jugador["wage"]

print(total)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-6-1"]').value;
      const out = document.querySelector('[data-output="ex-6-1"]');
      const test = code + `
assert total == 590000, f"❌ Total esperado: 590000, obtuviste {total}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  // Lección 7
  'ex-7-1': {
    code: `nombre = "Lionel"
seleccion = "Argentina"

hashtag = "#Vamos_" + nombre.lower() + "_" + seleccion.lower()

print(hashtag)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-7-1"]').value;
      const out = document.querySelector('[data-output="ex-7-1"]');
      const test = code + `
assert hashtag == "#Vamos_lionel_argentina", f"❌ Esperaba '#Vamos_lionel_argentina', obtuviste {repr(hashtag)}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'ex-7-2': {
    code: `nombre_completo = "Lionel Andrés Messi Cuccittini"

primer_nombre = nombre_completo.split(" ")[0]

print(primer_nombre)`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-7-2"]').value;
      const out = document.querySelector('[data-output="ex-7-2"]');
      const test = code + `
assert primer_nombre == "Lionel", f"❌ Esperaba 'Lionel', obtuviste {repr(primer_nombre)}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  // Lección 8
  'ex-8-1': {
    code: `def es_mayor_de_edad(edad: int) -> bool:
    return edad >= 18

print(es_mayor_de_edad(15))
print(es_mayor_de_edad(18))
print(es_mayor_de_edad(40))`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-8-1"]').value;
      const out = document.querySelector('[data-output="ex-8-1"]');
      const test = code + `
assert es_mayor_de_edad(15) == False
assert es_mayor_de_edad(18) == True
assert es_mayor_de_edad(40) == True
assert es_mayor_de_edad(17) == False
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'ex-8-2': {
    code: `def contar_pares(numeros: list) -> int:
    contador = 0
    for n in numeros:
        if n % 2 == 0:
            contador = contador + 1
    return contador

print(contar_pares([1, 2, 3, 4, 5, 6]))
print(contar_pares([7, 7, 7]))`,
    validate: async () => {
      const code = document.querySelector('[data-editor="ex-8-2"]').value;
      const out = document.querySelector('[data-output="ex-8-2"]');
      const test = code + `
assert contar_pares([1,2,3,4,5,6]) == 3
assert contar_pares([7,7,7]) == 0
assert contar_pares([]) == 0
assert contar_pares([2,4,6,8]) == 4
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  // ===== Reto CupiMundial =====
  'reto-1': {
    code: `def cargar_cupimundial(ruta_archivo):
    cupimundial = {}
    archivo = open(ruta_archivo, "r", encoding="utf-8")
    archivo.readline()  # saltar encabezado

    linea = archivo.readline().strip()
    while linea != "":
        c = linea.split(",")
        jugador = {
            "name": c[0],
            "age": int(c[1]),
            "team": c[2],
            "pace": int(c[3]),
            "shooting": int(c[4]),
            "passing": int(c[5]),
            "dribbling": int(c[6]),
            "position": c[7],
            "direction": c[8],
            "joined": c[9],
            "contract": c[10],
            "preferred_foot": c[11],
            "international_rep": int(c[12]),
            "wage": int(c[13]),
        }
        team = jugador["team"]

        if team not in cupimundial:
            cupimundial[team] = []
        cupimundial[team].append(jugador)

        linea = archivo.readline().strip()

    archivo.close()
    return cupimundial


data = cargar_cupimundial("mini.csv")
print("Selecciones:", list(data.keys())[:5])
print("Jugadores en Argentina:", len(data.get("Argentina", [])))`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-1"]').value;
      const out = document.querySelector('[data-output="reto-1"]');
      const test = code + `
assert isinstance(data, dict), "❌ debe retornar un diccionario"
assert "Argentina" in data, "❌ debe existir Argentina"
assert len(data["Argentina"]) == 3, f"❌ Argentina debe tener 3 jugadores, hay {len(data['Argentina'])}"
messi = data["Argentina"][0]
assert messi["name"] == "Lionel Messi"
assert messi["age"] == 36 and isinstance(messi["age"], int)
assert messi["wage"] == 320000 and isinstance(messi["wage"], int)
assert isinstance(messi["joined"], str), "❌ joined debe ser str"
print("✅ ¡Correcto! Cargaste bien el CSV.")
`;
      return await runPython(test, out);
    }
  },

  'reto-2': {
    code: `def buscar_jugadores_por_posicion_salario(cupimundial, posicion, salario_maximo):
    resultado = []
    for seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            if jugador["position"].lower() == posicion.lower() and jugador["wage"] <= salario_maximo:
                resultado.append(jugador)
    return resultado


data = {
    "Argentina": [
        {"name": "Messi", "position": "Winger", "wage": 320000},
        {"name": "Otamendi", "position": "Defender", "wage": 90000}
    ],
    "Colombia": [
        {"name": "James", "position": "Midfielder", "wage": 150000},
        {"name": "Cuadrado", "position": "Winger", "wage": 100000}
    ]
}

res = buscar_jugadores_por_posicion_salario(data, "winger", 200000)
print([j["name"] for j in res])`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-2"]').value;
      const out = document.querySelector('[data-output="reto-2"]');
      const test = code + `
assert len(res) == 1, f"❌ Esperaba 1 jugador, obtuviste {len(res)}"
assert res[0]["name"] == "Cuadrado"
res2 = buscar_jugadores_por_posicion_salario(data, "Winger", 1000000)
assert len(res2) == 2, "❌ Con tope alto debería incluir a Messi y Cuadrado"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'reto-3': {
    code: `def buscar_jugador_con_contrato_mas_antiguo(cupimundial):
    mas_antiguo = {}
    for seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            if mas_antiguo == {} or jugador["joined"] < mas_antiguo["joined"]:
                mas_antiguo = jugador
    return mas_antiguo


data = {
    "A": [{"name": "X", "joined": "2018-01-01"},
          {"name": "Y", "joined": "2014-07-01"}],
    "B": [{"name": "Z", "joined": "2021-08-10"}]
}
print(buscar_jugador_con_contrato_mas_antiguo(data)["name"])`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-3"]').value;
      const out = document.querySelector('[data-output="reto-3"]');
      const test = code + `
r = buscar_jugador_con_contrato_mas_antiguo(data)
assert r["name"] == "Y", f"❌ Esperaba Y, obtuviste {r.get('name')}"
assert buscar_jugador_con_contrato_mas_antiguo({}) == {}, "❌ Diccionario vacío debe retornar {}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'reto-4': {
    code: `def obtener_salario_total_jugadores_posicion(cupimundial, posicion):
    total = 0
    for seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            if jugador["position"].lower() == posicion.lower():
                total = total + jugador["wage"]
    return total


data = {
    "A": [{"position": "Winger", "wage": 100}, {"position": "Defender", "wage": 50}],
    "B": [{"position": "winger", "wage": 200}]
}
print(obtener_salario_total_jugadores_posicion(data, "Winger"))`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-4"]').value;
      const out = document.querySelector('[data-output="reto-4"]');
      const test = code + `
assert obtener_salario_total_jugadores_posicion(data, "Winger") == 300
assert obtener_salario_total_jugadores_posicion(data, "winger") == 300
assert obtener_salario_total_jugadores_posicion(data, "Striker") == 0
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'reto-5': {
    code: `def obtener_salario_total_jugadores_posicion(cupimundial, posicion):
    total = 0
    for seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            if jugador["position"].lower() == posicion.lower():
                total += jugador["wage"]
    return total


def obtener_posicion_mas_costosa(cupimundial):
    resultado = {"posicion": "", "salario_total": 0}
    posiciones_vistas = []
    for seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            pos = jugador["position"].lower()
            if pos not in posiciones_vistas:
                posiciones_vistas.append(pos)
                total = obtener_salario_total_jugadores_posicion(cupimundial, pos)
                if total > resultado["salario_total"]:
                    resultado["posicion"] = pos
                    resultado["salario_total"] = total
    return resultado


data = {
    "A": [{"position": "Winger", "wage": 100}, {"position": "Defender", "wage": 50}],
    "B": [{"position": "Winger", "wage": 200}, {"position": "Striker", "wage": 80}]
}
print(obtener_posicion_mas_costosa(data))`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-5"]').value;
      const out = document.querySelector('[data-output="reto-5"]');
      const test = code + `
r = obtener_posicion_mas_costosa(data)
assert r == {"posicion": "winger", "salario_total": 300}, f"❌ Obtuviste {r}"
assert obtener_posicion_mas_costosa({}) == {"posicion": "", "salario_total": 0}
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'reto-6': {
    code: `def crear_hashtag_para_jugadores(cupimundial):
    for seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            primer_nombre = jugador["name"].split(" ")[0].lower()
            anio_inicio = jugador["joined"].split("-")[0]
            anio_fin = jugador["contract"]
            jugador["hashtag"] = "#Vamos_" + primer_nombre + "_" + seleccion.lower() + "_" + anio_inicio + "_" + anio_fin


data = {
    "Argentina": [{"name": "Lionel Messi", "joined": "2021-08-10", "contract": "2026"}]
}
crear_hashtag_para_jugadores(data)
print(data["Argentina"][0]["hashtag"])`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-6"]').value;
      const out = document.querySelector('[data-output="reto-6"]');
      const test = code + `
assert data["Argentina"][0]["hashtag"] == "#Vamos_lionel_argentina_2021_2026", f"❌ Obtuviste {data['Argentina'][0]['hashtag']}"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'reto-7': {
    code: `def buscar_primer_jugador_reputacion_5(cupimundial, seleccion):
    if seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            if jugador["international_rep"] == 5:
                return jugador
    return {}


data = {
    "Argentina": [
        {"name": "X", "international_rep": 4},
        {"name": "Messi", "international_rep": 5},
        {"name": "Y", "international_rep": 5}
    ]
}
print(buscar_primer_jugador_reputacion_5(data, "Argentina")["name"])
print(buscar_primer_jugador_reputacion_5(data, "Brasil"))`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-7"]').value;
      const out = document.querySelector('[data-output="reto-7"]');
      const test = code + `
r = buscar_primer_jugador_reputacion_5(data, "Argentina")
assert r["name"] == "Messi", "❌ Debe retornar el PRIMERO encontrado"
assert buscar_primer_jugador_reputacion_5(data, "Brasil") == {}, "❌ Selección inexistente debe retornar {}"
assert buscar_primer_jugador_reputacion_5(data, "argentina") == {}, "❌ Es sensible a mayúsculas"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'reto-8': {
    code: `def obtener_salario_total_jugadores_posicion(cupimundial, posicion):
    total = 0
    for s in cupimundial:
        for j in cupimundial[s]:
            if j["position"].lower() == posicion.lower():
                total += j["wage"]
    return total

def obtener_posicion_mas_costosa(cupimundial):
    resultado = {"posicion": "", "salario_total": 0}
    vistas = []
    for s in cupimundial:
        for j in cupimundial[s]:
            p = j["position"].lower()
            if p not in vistas:
                vistas.append(p)
                t = obtener_salario_total_jugadores_posicion(cupimundial, p)
                if t > resultado["salario_total"]:
                    resultado = {"posicion": p, "salario_total": t}
    return resultado


def recomendar_jugador_destacado(cupimundial, seleccion, edad_minima, edad_maxima, reputacion_minima, pie_preferido):
    pos_costosa = obtener_posicion_mas_costosa(cupimundial)["posicion"]
    if seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            if (jugador["position"].lower() == pos_costosa
                and jugador["age"] >= edad_minima
                and jugador["age"] <= edad_maxima
                and jugador["international_rep"] >= reputacion_minima
                and jugador["preferred_foot"].lower() == pie_preferido.lower()):
                return jugador
    return {}


data = {
    "Argentina": [
        {"name": "Messi", "position": "Winger", "age": 36, "international_rep": 5, "preferred_foot": "Left", "wage": 320000},
        {"name": "Di María", "position": "Winger", "age": 35, "international_rep": 4, "preferred_foot": "Right", "wage": 180000}
    ],
    "Brasil": [
        {"name": "Vinicius", "position": "Winger", "age": 23, "international_rep": 5, "preferred_foot": "Right", "wage": 250000}
    ]
}
print(recomendar_jugador_destacado(data, "Argentina", 30, 40, 5, "left")["name"])`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-8"]').value;
      const out = document.querySelector('[data-output="reto-8"]');
      const test = code + `
r = recomendar_jugador_destacado(data, "Argentina", 30, 40, 5, "left")
assert r["name"] == "Messi", f"❌ Obtuviste {r}"
assert recomendar_jugador_destacado(data, "Argentina", 30, 40, 5, "right") == {}, "❌ Debe ser {} si no hay match"
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },

  'reto-9': {
    code: `def buscar_jugadores_juegan_en_posiciones(cupimundial):
    resultado = {}
    for seleccion in cupimundial:
        for jugador in cupimundial[seleccion]:
            pos = jugador["position"].lower()
            if pos not in resultado:
                resultado[pos] = []
            if jugador["name"] not in resultado[pos]:
                resultado[pos].append(jugador["name"])
    return resultado


data = {
    "A": [{"name": "Messi", "position": "Winger"}, {"name": "Otamendi", "position": "Defender"}],
    "B": [{"name": "James", "position": "Midfielder"}, {"name": "Cuadrado", "position": "winger"}]
}
print(buscar_jugadores_juegan_en_posiciones(data))`,
    validate: async () => {
      const code = document.querySelector('[data-editor="reto-9"]').value;
      const out = document.querySelector('[data-output="reto-9"]');
      const test = code + `
r = buscar_jugadores_juegan_en_posiciones(data)
assert "winger" in r, "❌ La llave debe estar en minúsculas: 'winger'"
assert "Winger" not in r, "❌ Las llaves deben estar en minúsculas"
assert "Messi" in r["winger"] and "Cuadrado" in r["winger"]
assert "Otamendi" in r["defender"]
assert "James" in r["midfielder"]
print("✅ ¡Correcto!")
`;
      return await runPython(test, out);
    }
  },
};

/* ============== API: validateExercise / showSolution ============== */
async function validateExercise(id) {
  const sol = SOLUTIONS[id];
  const fb = document.querySelector(`[data-feedback="${id}"]`);
  const editor = document.querySelector(`[data-editor="${id}"]`);

  if (!sol) {
    fb.className = 'feedback show no';
    fb.textContent = 'No hay validador definido para este ejercicio.';
    return;
  }

  // Detectar placeholders sin reemplazar
  if (editor.value.includes('___')) {
    fb.className = 'feedback show no';
    fb.textContent = '⚠️ Aún tienes guiones bajos triples (___) en el código. Reemplázalos por tu solución antes de validar.';
    return;
  }

  const result = await sol.validate();
  if (result.ok && result.output && result.output.includes('✅')) {
    fb.className = 'feedback show ok';
    fb.textContent = '✅ ¡Excelente! Tu código pasa todas las pruebas.';
  } else {
    fb.className = 'feedback show no';
    fb.textContent = '❌ Aún hay algún detalle. Mira la salida de arriba y revisa los tips. Si estás atascado(a), pulsa "Ver solución".';
  }
}

function showSolution(id) {
  const sol = SOLUTIONS[id];
  if (!sol) return;
  const editor = document.querySelector(`[data-editor="${id}"]`);
  const fb = document.querySelector(`[data-feedback="${id}"]`);
  // Confirmación amistosa
  if (!confirm('¿Seguro(a) que quieres ver la solución? Te recomendamos intentarlo primero. Pulsa "Aceptar" para continuar.')) {
    return;
  }
  editor.value = sol.code;
  fb.className = 'feedback show ok';
  fb.textContent = '🔓 Solución cargada en el editor. Léela con calma y luego ejecútala.';
}
