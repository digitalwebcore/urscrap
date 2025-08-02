'use client'

import { useEffect, useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import PersonalInfoStep from './components/PersonalInfoStep';
import BusinessInfoStep from './components/BusinessInfoStep';
import SubscriptionStep from './components/SubscriptionStep';
import SuccessStep from './components/SuccessStep';

export default function BuyerSignUpPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [form, setForm] = useState({
        // User fields
        name: '',
        email: '',
        password: '',
        confirm: '',
        // Buyer fields
        companyName: '',
        sellerName: '',
        address: '',
        gstNumber: '',
        phoneNumber: '',
        whatsappNumber: '',
        scrapCategory: '',
        gstCertificate: null,
        // Subscription fields
        selectedPlan: '',
        paymentId: '',
        orderId: '',
        selectedPlan2: null
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [paymentProcessing, setPaymentProcessing] = useState(false);

    const subscriptionPlans = [
        {
            id: 'basic',
            name: 'Basic Plan',
            price: process.env.NEXT_PUBLIC_BASIC_PLAN_PRICE,
            duration: '3 months',
            features: [
                'List up to 50 products',
                'Basic analytics',
                'Email support',
                'Standard listing visibility'
            ],
            color: 'bg-blue-200',
            popular: false
        },
        {
            id: 'premium',
            name: 'Premium Plan',
            price: process.env.NEXT_PUBLIC_PREMIUM_PLAN_PRICE,
            duration: '6 months',
            features: [
                'List up to 200 products',
                'Advanced analytics',
                'Priority support',
                'Featured listing badge',
                'Custom business profile'
            ],
            color: 'bg-green-200',
            popular: true
        },
        {
            id: 'enterprise',
            name: 'Enterprise Plan',
            price: process.env.NEXT_PUBLIC_ENTERPRISE_PLAN_PRICE,
            duration: '12 months',
            features: [
                'Unlimited product listings',
                'Premium analytics dashboard',
                '24/7 phone support',
                'Top listing priority',
                'Dedicated account manager',
                'Custom branding options'
            ],
            color: 'bg-purple-200',
            popular: false
        }
    ];

    // const scrapCategories = [
    //     'Metal Scrap',
    //     'Paper Scrap',
    //     'Plastic Scrap',
    //     'Electronic Waste',
    //     'Textile Scrap',
    //     'Glass Scrap',
    //     'Rubber Scrap',
    //     'Mixed Scrap',
    //     'Other'
    // ];

    const [scrapCategories, setScrapCategories] = useState([]);

    useEffect(()=>{
        const fetchScrapCategories = async () => {
            try {
                const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL + 'api/material');
                if (!response.ok) {
                    throw new Error('Failed to fetch scrap categories');
                }
                const data = await response.json();
                console.log(data,'this is data')
                setScrapCategories(data);
            } catch (error) {
                console.error('Error fetching scrap categories:', error);
                setError('Failed to load scrap categories. Please try again later.');
            }
        };

        fetchScrapCategories();
    },[])

    const handleChange = (e) => {
        if (e.target.type === 'file') {
            setForm({ ...form, [e.target.name]: e.target.files[0] });
        } else {
            setForm({ ...form, [e.target.name]: e.target.value });
        }
        // Clear error when user starts typing/selecting
        if (error) {
            setError('');
        }
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validateGST = (gstNumber) => {
        const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
        return gstRegex.test(gstNumber);
    };

    const validatePhone = (phone) => {
        const phoneRegex = /^[6-9]\d{9}$/;
        return phoneRegex.test(phone);
    };

    const validateStep1 = () => {
        // Check if all required fields are filled
        if (!form.name || !form.name.trim()) {
            setError('Name is required');
            return false;
        }
        
        if (!form.email || !form.email.trim()) {
            setError('Email is required');
            return false;
        }
        
        if (!validateEmail(form.email)) {
            setError('Please enter a valid email address');
            return false;
        }
        
        if (!form.password) {
            setError('Password is required');
            return false;
        }
        
        if (!form.confirm) {
            setError('Please confirm your password');
            return false;
        }
        
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters long');
            return false;
        }
        
        if (form.password !== form.confirm) {
            setError('Passwords do not match');
            return false;
        }
        
        return true;
    };

    const validateStep2 = () => {
        // Check if all required fields are filled
        if (!form.companyName || !form.companyName.trim()) {
            setError('Company name is required');
            return false;
        }
        
        if (!form.sellerName || !form.sellerName.trim()) {
            setError('Contact person name is required');
            return false;
        }
        
        if (!form.address || !form.address.trim()) {
            setError('Address is required');
            return false;
        }
        
        if (!form.gstNumber || !form.gstNumber.trim()) {
            setError('GST number is required');
            return false;
        }
        
        if (!validateGST(form.gstNumber)) {
            setError('Please enter a valid GST number (format: 22AAAAA0000A1Z5)');
            return false;
        }
        
        if (!form.phoneNumber || !form.phoneNumber.trim()) {
            setError('Phone number is required');
            return false;
        }
        
        if (!validatePhone(form.phoneNumber)) {
            setError('Please enter a valid 10-digit phone number starting with 6, 7, 8, or 9');
            return false;
        }
        
        // WhatsApp number is optional, but if provided, must be valid
        if (form.whatsappNumber && form.whatsappNumber.trim() && !validatePhone(form.whatsappNumber)) {
            setError('Please enter a valid WhatsApp number');
            return false;
        }
        
        if (!form.scrapCategory) {
            setError('Please select a scrap category');
            return false;
        }
        
        // GST Certificate is now mandatory
        if (!form.gstCertificate) {
            setError('GST Certificate upload is required');
            return false;
        }
        
        return true;
    };

    const validateStep3 = () => {
        if (!form.selectedPlan) {
            setError('Please select a subscription plan to continue');
            return false;
        }
        return true;
    };

    const handleNextStep = () => {
        setError('');
        
        if (currentStep === 1) {
            if (validateStep1()) {
                setCurrentStep(2);
            }
        } else if (currentStep === 2) {
            if (validateStep2()) {
                setCurrentStep(3);
            }
        }
    };

    const handlePrevStep = () => {
        setCurrentStep(currentStep - 1);
        setError('');
    };

    const selectPlan = (planId) => {
        setForm({ ...form, selectedPlan: planId,selectedPlan2: JSON.stringify(subscriptionPlans.find(plan => plan.id === planId)) });
        setError('');
    };

    const handlePayment = async () => {
        // Validate step 3 before proceeding with payment
        if (!validateStep3()) {
            return;
        }
        
        const selectedPlanDetails = subscriptionPlans.find(plan => plan.id === form.selectedPlan);
        setPaymentProcessing(true);
        setError('');
        
        try {
            console.log(selectedPlanDetails.price, 'this is price');
            const orderResponse = await fetch('/api/create-subscription-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    planId: form.selectedPlan,
                    amount: selectedPlanDetails.price,
                    email: form.email,
                    sellerEmail: form.email,
                    sellerName: form.name
                }),
            });

            const orderData = await orderResponse.json();

            if (!orderData.success) {
                setError(orderData.message || 'Failed to create payment order');
                setPaymentProcessing(false);
                return;
            }

            // Configure Razorpay options
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: selectedPlanDetails.price * 100,
                currency: 'INR',
                name: 'urscrap',
                description: `${selectedPlanDetails.name} - ${selectedPlanDetails.duration}`,
                order_id: orderData.orderId,
                handler: async function (response) {
                    // Payment successful
                    setForm(prev => ({
                        ...prev,
                        paymentId: response.razorpay_payment_id,
                        orderId: response.razorpay_order_id
                    }));

                    // Verify payment on backend
                    await verifyPaymentAndRegister(response);
                },
                prefill: {
                    name: form.name,
                    email: form.email,
                    contact: form.phoneNumber,
                },
                theme: {
                    color: '#000000',
                },
                modal: {
                    ondismiss: function () {
                        setPaymentProcessing(false);
                        setError('Payment cancelled. Please try again to complete your registration.');
                    }
                }
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();

        } catch (error) {
            console.error('Payment error:', error);
            setError('Payment failed. Please try again.');
            setPaymentProcessing(false);
        }
    };

    const verifyPaymentAndRegister = async (paymentResponse) => {
        setLoading(true);

        try {
            // Create FormData for file upload
            const formData = new FormData();
            Object.keys(form).forEach(key => {
                if (form[key] !== null && form[key] !== '') {
                    formData.append(key, form[key]);
                }
            });

            // Add payment details
            formData.append('paymentId', paymentResponse.razorpay_payment_id);
            formData.append('orderId', paymentResponse.razorpay_order_id);
            formData.append('signature', paymentResponse.razorpay_signature);

            // Register buyer with payment verification
            const regRes = await fetch(process.env.NEXT_PUBLIC_SITE_URL + 'api/register-buyer-with-subscription', {
                method: 'POST',
                body: formData,
            });

            const regData = await regRes.json();

            if (regData.success) {
                setSuccessMessage(`
                    🎉 Registration Successful! 
                    Your ${subscriptionPlans.find(p => p.id === form.selectedPlan)?.name} subscription is active.
                    Your account is now pending admin approval. You'll receive an email once approved.
                `);
                setCurrentStep(4); // Success step

                // Clear form
                setForm({
                    name: '', email: '', password: '', confirm: '',
                    companyName: '', sellerName: '', address: '', gstNumber: '',
                    phoneNumber: '', whatsappNumber: '', scrapCategory: '',
                    gstCertificate: null, selectedPlan: '', paymentId: '', orderId: ''
                });
            } else {
                setError(regData.message || 'Registration failed after payment. Please contact support.');
            }
        } catch (err) {
            console.error('Registration error:', err);
            setError('Registration failed after payment. Please contact support with your payment ID.');
        } finally {
            setLoading(false);
            setPaymentProcessing(false);
        }
    };

    // Helper function to check if current step is valid
    const isCurrentStepValid = () => {
        if (currentStep === 1) {
            return form.name.trim() && form.email.trim() && form.password && form.confirm && 
                   form.password === form.confirm && form.password.length >= 6 && validateEmail(form.email);
        } else if (currentStep === 2) {
            return form.companyName.trim() && form.sellerName.trim() && form.address.trim() && 
                   form.gstNumber.trim() && form.phoneNumber.trim() && form.scrapCategory && 
                   form.gstCertificate && validateGST(form.gstNumber) && validatePhone(form.phoneNumber);
        } else if (currentStep === 3) {
            return form.selectedPlan;
        }
        return false;
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-12">
            <div className="max-w-2xl w-full flex flex-col items-center text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 mb-4">
                    Buyer <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block">Sign Up</span>
                </h1>
                <p className="text-gray-600 mb-4 text-base font-medium max-w-2xl mx-auto">
                    Create your buyer account to discover and request scrap deals. Join <span className="font-bold text-[#eea62b]">urscrap</span> today!
                </p>
                
                {/* Step Progress Indicator */}
                <div className="flex items-center justify-center mb-8 w-full max-w-md">
                    {[1, 2, 3, 4].map((step) => (
                        <div key={step} className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                                currentStep >= step 
                                    ? 'bg-[#eea62b] text-black' 
                                    : 'bg-gray-200 text-gray-600'
                            }`}>
                                {currentStep > step ? <FiCheck className="w-4 h-4" /> : step}
                            </div>
                            {step < 4 && (
                                <div className={`w-8 h-1 mx-2 ${
                                    currentStep > step ? 'bg-[#eea62b]' : 'bg-gray-200'
                                }`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="w-full max-w-2xl flex flex-col items-center">
                {currentStep === 1 && (
                    <PersonalInfoStep
                        form={form}
                        handleChange={handleChange}
                        handleNextStep={handleNextStep}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                        showConfirmPassword={showConfirmPassword}
                        setShowConfirmPassword={setShowConfirmPassword}
                        isValid={isCurrentStepValid()}
                    />
                )}
                {currentStep === 2 && (
                    <BusinessInfoStep
                        form={form}
                        handleChange={handleChange}
                        handleNextStep={handleNextStep}
                        handlePrevStep={handlePrevStep}
                        scrapCategories={scrapCategories}
                        isValid={isCurrentStepValid()}
                    />
                )}
                {currentStep === 3 && (
                    <SubscriptionStep
                        form={form}
                        handlePrevStep={handlePrevStep}
                        handlePayment={handlePayment}
                        selectPlan={selectPlan}
                        subscriptionPlans={subscriptionPlans}
                        paymentProcessing={paymentProcessing}
                        isValid={isCurrentStepValid()}
                    />
                )}
                {currentStep === 4 && <SuccessStep />}
                
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mt-6 w-full text-center" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                
                {loading && (
                    <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative mt-6 w-full text-center" role="alert">
                        <strong className="font-bold">Processing: </strong>
                        <span className="block sm:inline">Please wait while we complete your registration...</span>
                    </div>
                )}
            </div>
        </div>
    );
}