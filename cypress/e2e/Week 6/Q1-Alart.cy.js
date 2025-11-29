describe('About Alart', () => {
    it('Simple alart',()=>{
        cy.visit("https://vinothqaacademy.com/alert-and-popup/")
        // cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
        cy.on("window:alart",(alartmessage)=>{
            expect(alartmessage).to.equal("I am js Alart")

        })
        cy.get('.elementor-element-fc8696a > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click()
    
        cy.get('#demotwo').should('have.text',"You clicked on OK!")
        
    })
    it('confirm alart',()=>{
        cy.visit("https://vinothqaacademy.com/alert-and-popup/")
        cy.on("window:confirm",(alartmessage)=>{
            expect(alartmessage).to.equal("Confirm pop up with OK and Cancel button")
        

        })
        cy.get('.elementor-element-01aedcf > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click()

        cy.get('#demo').should('have.text',"You clicked on OK!")
        // cy.get(':nth-child(1) > button').click()
        // cy.get("#result").should("have.text","You successfully clicked an alert")
    
})


it("Simple promt",()=>{
    cy.visit("https://vinothqaacademy.com/alert-and-popup/")
    // cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
    cy.window().then((win)=>{
        cy.stub(win,'prompt').returns('YES')
    })
    cy.get('.elementor-element-d0c9145 > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click();
    cy.get('#demoone').should('have.text',"Thanks for Liking Automation")

    
})
})