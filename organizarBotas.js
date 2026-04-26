function organizarBotas(botas) {
    const paresCompletos = [];
    const inventario = {};

    for (const bota of botas) {
        const { tipo, talla } = bota;
        const opuesto = tipo === 'I' ? 'R' : 'I';
        if (inventario[talla] && inventario[talla][opuesto] > 0) {
            paresCompletos.push(talla);
            inventario[talla][opuesto]--;
        } else {
            if (!inventario[talla]) {
                inventario[talla] = { I: 0, R: 0 };
            }
            inventario[talla][tipo]++;
        }
    }

    return paresCompletos;
}

const botas1 = [
    { tipo: 'I', talla: 38 },
    { tipo: 'R', talla: 38 },
    { tipo: 'R', talla: 42 },
    { tipo: 'I', talla: 41 },
    { tipo: 'I', talla: 42 }
];
console.log(organizarBotas(botas1)); // 38, 42

const botas2 = [
    { tipo: 'I', talla: 38 },
    { tipo: 'R', talla: 38 },
    { tipo: 'I', talla: 38 },
    { tipo: 'I', talla: 38 },
    { tipo: 'R', talla: 38 }
];

console.log(organizarBotas(botas2)); // 38, 38

const botas3 = [
    { tipo: 'I', talla: 38 },
    { tipo: 'R', talla: 36 },
    { tipo: 'R', talla: 42 },
    { tipo: 'I', talla: 41 },
    { tipo: 'I', talla: 43 }
];

console.log(organizarBotas(botas3)); // []