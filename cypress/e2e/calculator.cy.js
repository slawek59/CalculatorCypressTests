describe("Kalkulator", () => {
	beforeEach(() => {
		cy.visit("http://127.0.0.1:5500/index.html");
	});

	it("should allow entering numbers", () => {
		cy.get("#number1").type("2");
		cy.get("#number2").type("3");
		cy.get("#add").click();
		cy.get("#result").should("have.value", "5");
	});

	it("should perform addition", () => {
		cy.get("#number1").type("2");
		cy.get("#number2").type("3");
		cy.get("#add").click();
		cy.get("#result").should("have.value", "5");
	});

	it("should perform subtraction", () => {
		cy.get("#number1").type("5");
		cy.get("#number2").type("3");
		cy.get("#subtract").click();
		cy.get("#result").should("have.value", "2");
	});

	it("should perform multiplication", () => {
		cy.get("#number1").type("2");
		cy.get("#number2").type("3");
		cy.get("#multiply").click();
		cy.get("#result").should("have.value", "6");
	});

	it("should perform division", () => {
		cy.get("#number1").type("6");
		cy.get("#number2").type("3");
		cy.get("#divide").click();
		cy.get("#result").should("have.value", "2");
	});

	it("should work on negative numbers", () => {
		cy.get("#number1").type("-3");
		cy.get("#number2").type("2");
		cy.get("#add").click();
		cy.get("#result").should("have.value", "-1");
	});

	it("should work with zero", () => {
		cy.get("#number1").type("3");
		cy.get("#number2").type("0");
		cy.get("#multiply").click();
		cy.get("#result").should("have.value", "0");
	});

	it("should show error message for division by zero", () => {
		cy.get("#number1").type("6");
		cy.get("#number2").type("0");
		cy.get("#divide").click();
		cy.get("#result").should("have.value", "Nie mozna dzielic przez 0.");
	});
});
