"use client"
import { Code, Smartphone, BarChart3, Megaphone, Target, Zap, ShieldCheck, Menu, X, Sparkles, Bot, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

// You would typically install lucide-react: npm install lucide-react
// IMPORTANT: For dark mode to work with a class toggle, you need to add
// darkMode: 'class' to your tailwind.config.js file.

// --- Helper function to render simple markdown ---
const SimpleMarkdown = ({ text }) => {
    // This is a very basic parser for demonstration.
    // For a real app, consider a library like 'react-markdown'.
    const html = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\n\s?\*\s/g, '</li><li class="flex items-start"><svg class="w-4 h-4 mr-2 mt-1 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>') // List items
        .replace(/<\/li>/, '') // Remove first closing tag
        .replace(/<li/g, '<ul class="space-y-2 mt-2"><li') + '</li></ul>'; // Wrap in ul

    return <div className="prose prose-indigo dark:prose-invert" dangerouslySetInnerHTML={{ __html: html.replace(/<\/ul><\/li>/g, '</li></ul>') }} />;
};


const ServiceCard = ({ icon, title, description, children }) => (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-2xl dark:hover:shadow-indigo-900/20 transition-shadow duration-300 transform hover:-translate-y-2 border border-slate-100 dark:border-slate-700 h-full flex flex-col">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 mb-6">
            {icon}
        </div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">{description}</p>
        <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            {children}
        </ul>
        <a href="#" className="inline-block mt-6 font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors">
            Learn More &rarr;
        </a>
    </div>
);

const BenefitCard = ({ icon, title, description }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border dark:border-slate-700">
        <div className="text-indigo-500 dark:text-indigo-400 mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400">{description}</p>
    </div>
);


export default function ServicesPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [projectDescription, setProjectDescription] = useState('');
    const [generatedBrief, setGeneratedBrief] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [theme, setTheme] = useState('light');

    // --- Theme Toggle Logic ---
    useEffect(() => {
        // On initial load, check for saved theme in localStorage or user's OS preference
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (savedTheme) {
            setTheme(savedTheme);
        } else if (prefersDark) {
            setTheme('dark');
        }
    }, []);

    useEffect(() => {
        // Apply the theme to the document
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    // --- Gemini API Call Logic ---
    const handleGenerateBrief = async () => {
        if (!projectDescription.trim()) {
            setError('Please describe your project idea.');
            return;
        }
        setIsLoading(true);
        setError('');
        setGeneratedBrief('');

        const prompt = `
            You are an expert project manager at a leading web development agency called 'ProWeb Solutions'. A potential client has provided the following description of their project idea. Based on this description, create a concise and professional-sounding preliminary project brief.

            The brief should be formatted in Markdown and include the following sections:
            - **Project Title:** A catchy and descriptive title for the project.
            - **Project Summary:** A one-paragraph summary of the project.
            - **Key Features:** A bulleted list of 3-5 essential features for the minimum viable product (MVP).
            - **Suggested Technologies:** A bulleted list of recommended technologies (e.g., Frontend, Backend, Database).
            - **Estimated Timeline:** A brief, high-level timeline (e.g., 8-12 weeks).

            Client's Project Description:
            "${projectDescription}"

            Please generate the brief.
        `;

        try {
            const apiKey = ""; // This will be handled by the environment
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
            
            const payload = {
                contents: [{
                    parts: [{ text: prompt }]
                }]
            };

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.statusText}`);
            }

            const result = await response.json();
            
            if (result.candidates && result.candidates.length > 0 &&
                result.candidates[0].content && result.candidates[0].content.parts &&
                result.candidates[0].content.parts.length > 0) {
                const text = result.candidates[0].content.parts[0].text;
                setGeneratedBrief(text);
            } else {
                throw new Error("Invalid response structure from API.");
            }

        } catch (err) {
            console.error(err);
            setError('Sorry, we couldn\'t generate the brief at this time. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };


    const services = [
        {
            icon: <Code size={32} />,
            title: 'Web Development',
            description: 'We build responsive, high-performance websites that look great on all devices and are optimized for speed and user experience.',
            details: [
                'Custom Website Design',
                'E-commerce Solutions',
                'Content Management Systems (CMS)',
                'Web Application Development'
            ]
        },
        {
            icon: <Smartphone size={32} />,
            title: 'App Development',
            description: 'From concept to launch, we create intuitive and engaging mobile applications for both iOS and Android platforms.',
            details: [
                'Native iOS & Android Apps',
                'Cross-Platform Development',
                'UI/UX Design for Mobile',
                'App Maintenance & Support'
            ]
        },
        {
            icon: <BarChart3 size={32} />,
            title: 'SEO',
            description: 'Increase your online visibility and drive organic traffic with our proven search engine optimization strategies.',
            details: [
                'Keyword Research & Strategy',
                'On-Page & Off-Page SEO',
                'Technical SEO Audits',
                'Local SEO Services'
            ]
        },
        {
            icon: <Megaphone size={32} />,
            title: 'Digital Marketing',
            description: 'We create comprehensive digital marketing campaigns to connect you with your target audience and achieve your business goals.',
            details: [
                'Social Media Management',
                'Pay-Per-Click (PPC) Advertising',
                'Content Marketing',
                'Email Marketing Campaigns'
            ]
        }
    ];

    const benefits = [
        {
            icon: <Target size={40} />,
            title: 'Results-Driven Approach',
            description: 'We focus on measurable results, ensuring every project delivers a tangible return on investment.'
        },
        {
            icon: <Zap size={40} />,
            title: 'Agile & Efficient',
            description: 'Our agile methodology allows us to adapt quickly and deliver high-quality work on time and within budget.'
        },
        {
            icon: <ShieldCheck size={40} />,
            title: 'Dedicated Support',
            description: 'Your success is our priority. We provide ongoing support and maintenance to keep your digital assets performing.'
        }
    ];

    const navLinks = ['Home', 'Services', 'Portfolio', 'About', 'Contact'];

    return (
        <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300">
            {/* Header */}
            

            {/* Main Content */}
            <main>
                {/* Hero Section */}
                <section className="relative py-20 md:py-32 bg-white dark:bg-slate-900 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 bottom-0 z-0">
                        <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.1),_transparent_40%)]"></div>
                        <div className="absolute bottom-[-20%] right-[-10%] w-full h-full bg-[radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.1),_transparent_40%)]"></div>
                    </div>
                    <div className="container mx-auto px-6 text-center relative z-10">
                        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-tight">Digital Solutions to <span className="text-indigo-600 dark:text-indigo-400">Elevate Your Brand</span></h1>
                        <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            We craft stunning websites, build powerful applications, and execute data-driven marketing strategies to help your business thrive in the digital landscape.
                        </p>
                        <a href="#contact" className="mt-8 inline-block bg-indigo-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105">
                            Get a Free Consultation
                        </a>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-900">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Our Core Services</h2>
                            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Whatever your digital needs, we have the expertise to help you succeed.</p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
                            {services.map((service) => (
                                <ServiceCard key={service.title} icon={service.icon} title={service.title} description={service.description}>
                                    {service.details.map(detail => (
                                        <li key={detail} className="flex items-start">
                                            <ShieldCheck className="w-5 h-5 text-green-500 dark:text-green-400 mr-3 flex-shrink-0 mt-1" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ServiceCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- AI Project Brief Generator Section --- */}
                <section id="ai-generator" className="py-20 md:py-28 bg-white dark:bg-slate-800/50">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white flex items-center justify-center">
                                <Sparkles className="w-8 h-8 text-yellow-400 mr-3" />
                                AI Project Brief Generator
                            </h2>
                            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Have an idea? Describe it below and our AI will generate a preliminary project brief instantly.</p>
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700">
                                <textarea
                                    value={projectDescription}
                                    onChange={(e) => setProjectDescription(e.target.value)}
                                    placeholder="e.g., 'An app for local dog walkers to connect with pet owners...'"
                                    className="w-full h-32 p-4 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                                    disabled={isLoading}
                                ></textarea>
                                <button
                                    onClick={handleGenerateBrief}
                                    disabled={isLoading}
                                    className="mt-4 w-full flex items-center justify-center bg-indigo-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-105 disabled:bg-indigo-400 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5 mr-2" />
                                            Generate My Brief
                                        </>
                                    )}
                                </button>
                                {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
                            </div>

                            {generatedBrief && (
                                <div className="mt-10 bg-slate-100 dark:bg-slate-800 p-8 rounded-xl border border-slate-200 dark:border-slate-700">
                                     <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                                        <Bot className="w-7 h-7 text-indigo-600 dark:text-indigo-400 mr-3" />
                                        Your AI-Generated Project Brief
                                    </h3>
                                    <div className="text-slate-700 dark:text-slate-300 space-y-4">
                                        <SimpleMarkdown text={generatedBrief} />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>


                {/* Why Choose Us Section */}
                <section className="bg-slate-50 dark:bg-slate-900 py-20 md:py-28">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Why Partner With Us?</h2>
                            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">We're more than just a service provider; we're your dedicated partner in digital growth.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {benefits.map(benefit => <BenefitCard key={benefit.title} {...benefit} />)}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section id="contact" className="bg-indigo-600">
                    <div className="container mx-auto px-6 py-20 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Start Your Project?</h2>
                        <p className="mt-4 text-lg text-indigo-200 dark:text-indigo-300 max-w-2xl mx-auto">Let's talk about how we can help you achieve your goals. Our team is ready to provide a free, no-obligation consultation.</p>
                        <a href="#" className="mt-8 inline-block bg-white text-indigo-600 font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-slate-100 transition-transform transform hover:scale-105">
                            Schedule a Call
                        </a>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-slate-800 dark:bg-black/50 text-slate-300">
                <div className="container mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">ProWeb Solutions</h3>
                            <p className="text-slate-400">Your partner in crafting exceptional digital experiences.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-4">Services</h4>
                            <ul className="space-y-2">
                                {services.map(s => <li key={s.title}><a href="#services" className="hover:text-white transition-colors">{s.title}</a></li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-4">Company</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-4">Connect</h4>
                            {/* Add social media links here */}
                        </div>
                    </div>
                    <div className="mt-12 border-t border-slate-700 dark:border-slate-600 pt-8 text-center text-slate-400 text-sm">
                        <p>&copy; {new Date().getFullYear()} ProWeb Solutions. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
