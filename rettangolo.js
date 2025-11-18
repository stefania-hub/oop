
class Rettangolo {

    constructor(base, altezza, colore) {
        this.base = base;
        this.altezza = altezza;
        this.colore= colore;
    }

    calcolaArea(){
        const area = this.base * this.altezza
        return area;
    }

    calcolaPerimetro(){
        const perimetro = 2 * this.base + this.altezza
        return perimetro;

    }


    toString(){
        const string = 'Rettangolo\n'  + 
                       'base: ' + this.base + '\n' +
                       'altezza: ' + this.altezza + '\n' +
                       'colore: ' + this.colore+ '\n' +
                       'area: ' + this.calcolaArea() + '\n' +
                       'perimetro: ' + this.calcolaPerimetro();

        return string


    }

}


