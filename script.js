function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function singular(word) {
    if (word.endsWith("s")) {
        return word.slice(0, -1);
    }
    return word;
}

function convertToFOL() {
    let sentence = document.getElementById("sentence").value.trim().toLowerCase();

    let fol = "";
    let rule = "";

    if (sentence === "") {
        alert("Please enter a sentence");
        return;
    }

    let words = sentence.split(" ");

    // Rule 1: All A are B
    if (words[0] === "all" && words[2] === "are") {
        let subject = capitalize(singular(words[1]));
        let predicate = capitalize(words[3]);

        fol = "∀x (" + subject + "(x) → " + predicate + "(x))";
        rule = "Rule: All A are B → ∀x (A(x) → B(x))";
    }

    // Rule 2: Some A are B
    else if (words[0] === "some" && words[2] === "are") {
        let subject = capitalize(singular(words[1]));
        let predicate = capitalize(words[3]);

        fol = "∃x (" + subject + "(x) ∧ " + predicate + "(x))";
        rule = "Rule: Some A are B → ∃x (A(x) ∧ B(x))";
    }

    // Rule 3: No A are B
    else if (words[0] === "no" && words[2] === "are") {
        let subject = capitalize(singular(words[1]));
        let predicate = capitalize(words[3]);

        fol = "∀x (" + subject + "(x) → ¬" + predicate + "(x))";
        rule = "Rule: No A are B → ∀x (A(x) → ¬B(x))";
    }

    // Rule 4: Every A is B
    else if (words[0] === "every" && words[2] === "is") {
        let subject = capitalize(singular(words[1]));
        let predicate = capitalize(words[3]);

        fol = "∀x (" + subject + "(x) → " + predicate + "(x))";
        rule = "Rule: Every A is B → ∀x (A(x) → B(x))";
    }

    // Rule 5: Name is Class
    else if (words.length === 3 && words[1] === "is") {
        let name = capitalize(words[0]);
        let predicate = capitalize(words[2]);

        fol = predicate + "(" + name + ")";
        rule = "Rule: A is B → B(A)";
    }

    else {
        fol = "Pattern not recognized";
        rule = "Please try simple sentences like: All students are intelligent";
    }

    document.getElementById("folResult").innerText = fol;
    document.getElementById("ruleResult").innerText = rule;
}