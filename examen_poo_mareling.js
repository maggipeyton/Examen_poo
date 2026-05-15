//Mareling Julieth Espinoza Arguello

// Clase Base - Empleado

class Empleado {
    constructor(nombre, cedula, salarioBase) {
        this.nombre = nombre;       // publico
        this.cedula = cedula;       // publico
        this.salarioBase = salarioBase; // privado
    }

    // Atributo privado usando la sintaxis de campos de clase
    #salarioBase;

    // Setter: valida que el salario sea mayor a cero
    set salario(monto) {
        if (monto <= 0) {
            console.log("Error: El salario no puede ser negativo o cero");
        } else {
            this.salarioBase = monto;
        }
    }

    // Getter: retorna el salario base privado
    get salario() {
        return this.salarioBase;
    }

    // Calcula el salario neto (en la base solo devuelve el salario base)
    calcularSalarioNeto() {
        return this.    salarioBase;
    }

    // Muestra los detalles del empleado en consola
    mostrarDetalles() {
        console.log(`Empleado: ${this.nombre}, Cédula: ${this.cedula}, Salario Neto: C$${this.calcularSalarioNeto()}`);
    }
}


// Clases Hijas - Herencia y Polimorfismo

// Clase Desarrollador hereda de Empleado
class Desarrollador extends Empleado {
    constructor(nombre, cedula, salarioBase, lenguajeProgramacion) {
        super(nombre, cedula, salarioBase); // llamamos al constructor del padre
        this.lenguajeProgramacion = lenguajeProgramacion; // atributo nuevo publico
    }

    // Polimorfismo: sobreescribimos calcularSalarioNeto
    // Los desarrolladores reciben un bono fijo de C$1500
    calcularSalarioNeto() {
        const bono = 1500;
        return this.salario + bono;
    }

    // Sobreescribimos mostrarDetalles con el formato para desarrolladores
    mostrarDetalles() {
        console.log(`Desarrollador de ${this.lenguajeProgramacion}: ${this.nombre}, Cédula: ${this.cedula}, Salario Neto: C$${this.calcularSalarioNeto()}`);
    }
}

// Clase Gerente hereda de Empleado
class Gerente extends Empleado {
    constructor(nombre, cedula, salarioBase, departamento) {
        super(nombre, cedula, salarioBase);
        this.departamento = departamento; // atributo nuevo publico
    }

    // Polimorfismo: sobreescribimos calcularSalarioNeto
    // Los gerentes reciben un 20% extra sobre su salario base
    calcularSalarioNeto() {
        const bono = this.salario * 0.20;
        return this.salario + bono;
    }

    // Sobreescribimos mostrarDetalles con el formato para gerentes
    mostrarDetalles() {
        console.log(`Gerente del departamento de ${this.departamento}: ${this.nombre}, Cédula: ${this.cedula}, Salario Neto: C$${this.calcularSalarioNeto()}`);
    }
}



// Pruebas - Instanciación de Objetos


// 1. Creamos un Desarrollador
const carlos = new Desarrollador("Carlos", "001", 10000, "JavaScript");

// 2. Creamos una Gerente
const ana = new Gerente("Ana", "002", 15000, "IT");

// 3. Probamos el encapsulamiento: intentamos poner salario negativo
carlos.salario = -5000;

// 4. Cambiamos el salario de Ana correctamente usando el setter
ana.salario = 18000;

// 5. Mostramos los detalles de ambos (con polimorfismo aplicado)
carlos.mostrarDetalles();
ana.mostrarDetalles();