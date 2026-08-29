describe("Teste Calculadora", function(){
    
    it("Soma válidas", function(){
        expect(soma(1,2)).toBe(3);
        expect(soma(9,9)).toBe(18);
    });

        it("Subtrações válidas", function(){
        expect(soma(1,2)).toBe(-1);
        expect(soma(9,9)).toBe(0);
    });

        it("Multiplicações válidas", function(){
        expect(soma(1,2)).toBe(2);
        expect(soma(9,9)).toBe(81);
    });

        it("Divisões válidas", function(){
        expect(soma(1,2)).toBe(0,5);
        expect(soma(9,9)).toBe(1);
    });
});