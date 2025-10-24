class Calculator {
    constructor() {
        this.currentInput = '';
        this.previousInput = '';
        this.operation = null;
        this.shouldResetScreen = false;
        
        this.display = document.getElementById('display');
        this.previousOperationDisplay = document.getElementById('previous-operation');
        
        this.initializeEventListeners();
        this.clearDisplay();
    }

    initializeEventListeners() {
        // Números
        document.getElementById('btn-0').addEventListener('click', () => this.appendNumber('0'));
        document.getElementById('btn-1').addEventListener('click', () => this.appendNumber('1'));
        document.getElementById('btn-2').addEventListener('click', () => this.appendNumber('2'));
        document.getElementById('btn-3').addEventListener('click', () => this.appendNumber('3'));
        document.getElementById('btn-4').addEventListener('click', () => this.appendNumber('4'));
        document.getElementById('btn-5').addEventListener('click', () => this.appendNumber('5'));
        document.getElementById('btn-6').addEventListener('click', () => this.appendNumber('6'));
        document.getElementById('btn-7').addEventListener('click', () => this.appendNumber('7'));
        document.getElementById('btn-8').addEventListener('click', () => this.appendNumber('8'));
        document.getElementById('btn-9').addEventListener('click', () => this.appendNumber('9'));

        // Operadores
        document.getElementById('add-btn').addEventListener('click', () => this.appendOperator('+'));
        document.getElementById('subtract-btn').addEventListener('click', () => this.appendOperator('-'));
        document.getElementById('multiply-btn').addEventListener('click', () => this.appendOperator('*'));
        document.getElementById('divide-btn').addEventListener('click', () => this.appendOperator('/'));

        // Outras funções
        document.getElementById('decimal-btn').addEventListener('click', () => this.appendDecimal());
        document.getElementById('equals-btn').addEventListener('click', () => this.calculate());
        document.getElementById('clear-btn').addEventListener('click', () => this.clearDisplay());
        document.getElementById('delete-btn').addEventListener('click', () => this.deleteLast());

        // Teclado
        document.addEventListener('keydown', (event) => this.handleKeyboardInput(event));

        // Efeitos visuais nos botões
        this.addButtonEffects();
    }

    addButtonEffects() {
        const buttons = document.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('mousedown', () => {
                button.classList.add('pressed');
            });
            
            button.addEventListener('mouseup', () => {
                button.classList.remove('pressed');
            });
            
            button.addEventListener('mouseleave', () => {
                button.classList.remove('pressed');
            });
            
            // Touch events para dispositivos móveis
            button.addEventListener('touchstart', (e) => {
                e.preventDefault();
                button.classList.add('pressed');
            });
            
            button.addEventListener('touchend', (e) => {
                e.preventDefault();
                button.classList.remove('pressed');
            });
        });
    }

    appendNumber(number) {
        if (this.display.value === '0' || this.shouldResetScreen) {
            this.resetScreen();
        }
        this.currentInput += number;
        this.updateDisplay();
    }

    appendOperator(op) {
        if (this.currentInput === '') return;
        
        if (this.previousInput !== '' && this.operation !== null) {
            this.calculate();
        }
        
        this.operation = op;
        this.previousInput = this.currentInput;
        this.currentInput = '';
        
        this.previousOperationDisplay.textContent = `${this.formatDisplayNumber(this.previousInput)} ${this.getOperationSymbol(op)}`;
        this.shouldResetScreen = true;
    }

    appendDecimal() {
        if (this.shouldResetScreen) this.resetScreen();
        if (this.currentInput.includes('.')) return;
        if (this.currentInput === '') this.currentInput = '0';
        this.currentInput += '.';
        this.updateDisplay();
    }

    calculate() {
        if (this.previousInput === '' || this.currentInput === '' || this.operation === null) return;
        
        let result;
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.showError('Erro: Divisão por zero!');
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }
        
        this.currentInput = this.roundResult(result).toString();
        this.operation = null;
        this.previousInput = '';
        this.previousOperationDisplay.textContent = '';
        this.updateDisplay();
        this.shouldResetScreen = true;
    }

    clearDisplay() {
        this.currentInput = '';
        this.previousInput = '';
        this.operation = null;
        this.previousOperationDisplay.textContent = '';
        this.updateDisplay();
    }

    deleteLast() {
        if (this.currentInput.length > 0) {
            this.currentInput = this.currentInput.slice(0, -1);
            this.updateDisplay();
        }
    }

    resetScreen() {
        this.display.value = '';
        this.shouldResetScreen = false;
    }

    updateDisplay() {
        this.display.value = this.formatDisplayNumber(this.currentInput) || '0';
    }

    formatDisplayNumber(number) {
        if (number === '') return '';
        
        const num = parseFloat(number);
        if (isNaN(num)) return number;
        
        // Formata números muito grandes ou com muitas casas decimais
        if (number.length > 12) {
            return num.toExponential(6);
        }
        
        return number;
    }

    roundResult(number) {
        return Math.round(number * 100000000) / 100000000;
    }

    getOperationSymbol(op) {
        const symbols = {
            '+': '+',
            '-': '-',
            '*': '×',
            '/': '÷'
        };
        return symbols[op] || '';
    }

    showError(message) {
        this.display.value = message;
        this.currentInput = '';
        this.previousInput = '';
        this.operation = null;
        this.previousOperationDisplay.textContent = '';
        this.shouldResetScreen = true;
        
        // Remove a mensagem de erro após 2 segundos
        setTimeout(() => {
            if (this.display.value === message) {
                this.clearDisplay();
            }
        }, 2000);
    }

    handleKeyboardInput(event) {
        if (event.key >= '0' && event.key <= '9') {
            this.appendNumber(event.key);
        } else if (event.key === '.') {
            this.appendDecimal();
        } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
            this.appendOperator(event.key);
        } else if (event.key === 'Enter' || event.key === '=') {
            event.preventDefault();
            this.calculate();
        } else if (event.key === 'Escape' || event.key === 'Delete') {
            this.clearDisplay();
        } else if (event.key === 'Backspace') {
            this.deleteLast();
        }
    }
}

// Inicializar a calculadora quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});