function openModal(type) {
    let text = "";

    if (type === "phishing") {
        text = `
        <h2>Phishing Detection Chrome Extension</h2>
        <div class="modal-meta">2024 | Python, Random Forest, Flask, JavaScript</div>
        <ul>
            <li>Built an end-to-end ML-powered browser extension to detect malicious URLs in real time, achieving 95% classification accuracy on the UCI Phishing Websites Dataset.</li>
            <li>Extracted 20+ handcrafted URL features; applied SMOTE to balance the dataset and trained a Random Forest classifier with cross-validated evaluation.</li>
            <li>Exposed the trained model via a Flask REST API and integrated it with a Chrome extension popup (JavaScript + HTML/CSS) for seamless in-browser URL scanning.</li>
            <li>Structured the project with full test suite (test_model.py, test_api.py) and exploratory analysis pipeline.</li>
        </ul>`;
    } 
    else if (type === "digital") {
        text = `
        <h2>Digital Twin — Solar Energy Forecasting</h2>
        <div class="modal-meta">2025 | Python, GRU, Attention, Open-Meteo API</div>
        <ul>
            <li>Developed a digital twin system for real-time solar energy prediction using 10 years of hourly weather data from Trichy fetched via the Open-Meteo API.</li>
            <li>Engineered a GRU model with Attention mechanism for time-series forecasting, improving prediction accuracy over baseline LSTM by capturing long-range temporal dependencies.</li>
            <li>Built a complete data cleaning pipeline to handle missing values and outliers, and an interactive dashboard for visualizing actual vs. predicted values.</li>
        </ul>`;
    } 
    else if (type === "qkd") {
        text = `
        <h2>BB84 Quantum Key Distribution</h2>
        <div class="modal-meta">2025 | Python, QKD, Neural Networks</div>
        <ul>
            <li>Simulated the BB84 quantum key distribution protocol and implemented a neural network-based eavesdropper detection model to identify intercept-resend attacks.</li>
            <li>Analyzed quantum bit error rates (QBER) and demonstrated how ML can enhance security verification in quantum communication channels.</li>
            <li>Demonstrated that even small eavesdropping interventions raise QBER above the 11% security threshold, validating the BB84 protocol’s theoretical security guarantees through simulation.</li>
        </ul>`;
    } 
    else if (type === "phishing-research") {
        text = `
        <h2>Phishing URL Detection ML Research</h2>
        <div class="modal-meta">2023 | Python, Scikit-learn, Feature Engineering</div>
        <ul>
            <li>Built an ML pipeline for phishing URL classification using lexical, host-based, and content-based features with ensemble methods and hyperparameter tuning.</li>
            <li>Evaluated model performance across multiple classifiers (SVM, Decision Tree, Random Forest) and produced a comparative analysis report for academic submission.</li>
        </ul>`;
    } 
    else if (type === "kobo") {
        text = `
        <h2>KoboToolbox Encryption</h2>
        <div class="modal-meta">2023 | Research Project @ UC Berkeley</div>
        <ul>
            <li>Implemented end-to-end encryption for secure data collection on the KoboToolbox platform used in sensitive field research.</li>
            <li>Ensured safe handling and transmission of personal data in compliance with research ethics protocols.</li>
            <li>Collaborated remotely with an international research team, demonstrating ability to work in cross-functional, asynchronous environments across time zones.</li>
        </ul>`;
    }

    document.getElementById("modal-text").innerHTML = text;
    
    const modal = document.getElementById("modal");
    modal.style.display = "flex";
    
    // Trigger reflow to restart animation correctly
    void modal.offsetWidth;
    
    modal.classList.add("show");
}

function closeModal() {
    const modal = document.getElementById("modal");
    modal.classList.remove("show");
    
    // Wait for the css opacity transition to finish before setting display to none
    setTimeout(() => {
        modal.style.display = "none";
    }, 400); 
}

// Close the modal when clicking outside of the card content
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        closeModal();
    }
}