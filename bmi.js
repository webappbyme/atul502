// BMI Calculator JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const bmiForm = document.getElementById('bmi-form');
    const bmiResult = document.getElementById('bmi-result');
    const bmiValue = document.getElementById('bmi-value');
    const bmiCategory = document.getElementById('bmi-category');
    const bmiExplanation = document.getElementById('bmi-explanation');
    
    if (bmiForm) {
        bmiForm.addEventListener('submit', function(e) {
            e.preventDefault();
            calculateBMI();
        });
        
        // Also calculate when inputs change
        const inputs = bmiForm.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                // Only calculate if all required fields have values
                const height = document.getElementById('height').value;
                const weight = document.getElementById('weight').value;
                
                if (height && weight) {
                    calculateBMI();
                }
            });
        });
    }
    
    function calculateBMI() {
        // Get input values
        const heightUnit = document.getElementById('height-unit').value;
        const weightUnit = document.getElementById('weight-unit').value;
        let height = parseFloat(document.getElementById('height').value);
        let weight = parseFloat(document.getElementById('weight').value);
        
        // Validate inputs
        if (!height || !weight || height <= 0 || weight <= 0) {
            showNotification('Please enter valid height and weight values.', 'error');
            return;
        }
        
        // Convert to metric system (kg and meters) for calculation
        if (heightUnit === 'inches') {
            height = height * 0.0254; // Convert inches to meters
        } else if (heightUnit === 'feet') {
            height = height * 0.3048; // Convert feet to meters
        } else if (heightUnit === 'cm') {
            height = height / 100; // Convert cm to meters
        }
        
        if (weightUnit === 'pounds') {
            weight = weight * 0.453592; // Convert pounds to kg
        }
        
        // Calculate BMI
        const bmi = weight / (height * height);
        const roundedBMI = Math.round(bmi * 10) / 10;
        
        // Determine category
        let category = '';
        let explanation = '';
        
        if (bmi < 18.5) {
            category = 'Underweight';
            explanation = 'You may need to gain weight. Consider consulting with a nutritionist for a healthy weight gain plan.';
            bmiResult.className = 'bmi-result underweight';
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal weight';
            explanation = 'Congratulations! You have a healthy body weight. Maintain your current lifestyle with balanced nutrition and regular exercise.';
            bmiResult.className = 'bmi-result normal';
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight';
            explanation = 'You may need to lose some weight for better health. Consider increasing physical activity and improving your diet.';
            bmiResult.className = 'bmi-result overweight';
        } else {
            category = 'Obese';
            explanation = 'It is recommended to consult with a healthcare provider for a weight management plan tailored to your needs.';
            bmiResult.className = 'bmi-result obese';
        }
        
        // Display results
        bmiValue.textContent = roundedBMI;
        bmiCategory.textContent = category;
        bmiExplanation.textContent = explanation;
        bmiResult.style.display = 'block';
        
        // Scroll to results
        bmiResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Unit conversion helpers
    function showNotification(message, type = 'info') {
        // Use the notification function from main.js if available
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            // Fallback notification
            alert(message);
        }
    }
});