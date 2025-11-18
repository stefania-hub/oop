class Teacher extends Human {

    constructor(name, surname, students) {

        super(name, surname);

        this.students = students;
    }

    toString() {


        const prof = "name: " + this.name + "\n" +
            "cognome: " + this.surname + "\n" + "------------\n";
        let listaStudenti = "";

        for (let i = 0; i < this.students.length; i++) {

            const studente = this.students[i];


            listaStudenti = listaStudenti +

                studente.name + " " +
                studente.surname +
                " - media: " + studente.calculateMean() +
                "\n";

        }
        return prof + listaStudenti;


    }

}





