 let currentInput = '0';
        let expression = '';
        let shouldResetDisplay = false;
        let isCalculating = false;

        const funnyLoadingMessages = [
            "Calculating...",
            "Initializing Quantum Processors...",
            "Consulting the Ancient Math Scrolls...",
            "Running on RTX 4090...",
            "Uploading to Cloud...",
            "Asking the God of Mathematics...",
            "Running Completely Useless Algorithms...",
            "Checking with Einstein's Ghost...",
            "Calibrating Flux Capacitor...",
            "Downloading More RAM...",
            "Invoking AI Overlords...",
            "Sacrificing CPU Cycles to Math Demons...",
            "Bribing Calculator Spirits...",
            "Converting to Quantum Binary...",
            "Outsourcing Calculation to Mars...",
            "Using Blockchain for Extra Security...",
            "Applying Machine Learning Magic...",
            "Consulting Magic 8-Ball...",
            "Rolling Cosmic Dice...",
            "Activating Turbo Math Mode...",
            "Channeling Mathematical Energies...",
            "Performing Ritual Math Dance...",
            "Asking Siri for Help...",
            "Googling the Answer...",
            "Consulting Wikipedia...",
            "Phoning a Friend...",
            "Using Ancient Abacus Technology...",
            "Translating to Klingon Numbers...",
            "Summoning Calculator Wizards...",
            "Heating Up Processing Cores..."
        ];

        function updateDisplay() {
            document.getElementById('result').textContent = currentInput;
            document.getElementById('expression').textContent = expression;
        }

        function inputNumber(num) {
            if (isCalculating) return;
            
            if (shouldResetDisplay) {
                currentInput = num;
                shouldResetDisplay = false;
            } else {
                currentInput = currentInput === '0' ? num : currentInput + num;
            }
            updateDisplay();
        }

        function inputOperator(op) {
            if (isCalculating) return;
            
            expression = currentInput + ' ' + op + ' ';
            shouldResetDisplay = true;
            updateDisplay();
        }

        function inputDecimal() {
            if (isCalculating) return;
            
            if (shouldResetDisplay) {
                currentInput = '0.';
                shouldResetDisplay = false;
            } else if (!currentInput.includes('.')) {
                currentInput += '.';
            }
            updateDisplay();
        }

        function clearAll() {
            currentInput = '0';
            expression = '';
            shouldResetDisplay = false;
            updateDisplay();
        }

        function clearEntry() {
            currentInput = '0';
            updateDisplay();
        }

        function backspace() {
            if (isCalculating) return;
            
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
        }

        function generateHilariousResult(expr) {
            const sillyAnswers = [
                "42", "π", "∞", "404", "NaN", "undefined", "null", "true", "false",
                "ERROR 404: Math Not Found", "Ask Google", "It's Complicated", "Maybe?", 
                "POTATO", "FISH", "BANANA", "Your Mom", "Call Tech Support",
                "Windows Update Required", "Subscribe to Premium Math", "Connection Timeout",
                "Access Denied", "Insufficient Math Privileges", "Blue Screen of Math",
                "Calculating... Please Wait Forever", "Math.exe Has Stopped Working",
                "Unable to Math Right Now", "Try Again Tomorrow", "Math is Hard",
                "Does Not Compute", "Beep Boop", "01001000 01100101 01101100 01110000",
                "The Answer is Out There", "Trust Me Bro", "Approximately Fish",
                "Seven and Three Quarters", "Eleventy-Two", "A Gazillion"
            ];

            // 30% chance to return a wildly wrong number
            if (Math.random() < 0.3) {
                const wrongNumbers = [
                    Math.floor(Math.random() * 9999),
                    69, 420, 1337, 8008, 80085, 123456, 999999,
                    -Math.floor(Math.random() * 1000),
                    Math.random().toFixed(8),
                    Math.floor(Math.random() * 10) + 0.5
                ];
                return wrongNumbers[Math.floor(Math.random() * wrongNumbers.length)];
            }

            // 20% chance to return "almost right" answer (close but wrong)
            if (Math.random() < 0.2) {
                try {
                    const realAnswer = eval(expr.replace('×', '*').replace('÷', '/').replace('−', '-'));
                    if (!isNaN(realAnswer)) {
                        const offset = Math.floor(Math.random() * 10) + 1;
                        return Math.random() < 0.5 ? realAnswer + offset : realAnswer - offset;
                    }
                } catch (e) {
                    // Fall through to silly answers
                }
            }

            return sillyAnswers[Math.floor(Math.random() * sillyAnswers.length)];
        }

        async function calculate() {
            if (isCalculating) return;
            
            const fullExpression = expression + currentInput;
            const resultElement = document.getElementById('result');
            const expressionElement = document.getElementById('expression');
            
            isCalculating = true;
            
            // Show the full expression
            expressionElement.textContent = fullExpression + ' =';
            
            // Add loading class for animation
            resultElement.classList.add('loading');
            
            // Select random loading messages (3-8 messages)
            const numMessages = Math.floor(Math.random() * 6) + 3;
            const selectedMessages = [];
            
            while (selectedMessages.length < numMessages) {
                const randomMessage = funnyLoadingMessages[Math.floor(Math.random() * funnyLoadingMessages.length)];
                if (!selectedMessages.includes(randomMessage)) {
                    selectedMessages.push(randomMessage);
                }
            }
            
            // Show loading messages with random delays
            for (let i = 0; i < selectedMessages.length; i++) {
                resultElement.textContent = selectedMessages[i];
                const delay = Math.random() * 1200 + 600; // 600-1800ms
                await new Promise(resolve => setTimeout(resolve, delay));
            }
            
            // Final dramatic pause
            resultElement.textContent = "Computing Final Result...";
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show the hilariously wrong answer
            resultElement.classList.remove('loading');
            const funnyAnswer = generateHilariousResult(fullExpression);
            currentInput = funnyAnswer.toString();
            expression = '';
            shouldResetDisplay = true;
            isCalculating = false;
            
            updateDisplay();
        }

        // Placeholder functions for advanced features
        function inputPercent() { }
        function inputFunction(func) { }
        function toggleSign() { 
            if (currentInput !== '0' && !currentInput.includes('-')) {
                currentInput = '-' + currentInput;
                updateDisplay();
            }
        }

        // Initialize display
        updateDisplay();