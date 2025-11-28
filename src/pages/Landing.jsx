import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Landing() {
    return (
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-green-50 via-white to-orange-50">
            {/* Header */}
            <motion.header
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="border-b-4 border-green-600 bg-white shadow-md"
            >
                <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg">
                                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-green-800">PMAJAY Portal</h1>
                                <p className="text-sm text-green-600">PMAJAY Access System</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.header>

            {/* Main Content */}
            <main className="flex flex-1 flex-col items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-12 text-center"
                >
                    <h2 className="mb-4 text-5xl font-extrabold text-green-800 sm:text-6xl">
                        Secure Access Portal
                    </h2>
                    <p className="text-lg text-gray-700">
                        Select your role to proceed to the authentication area
                    </p>
                    <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-orange-600">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        <span className="font-semibold">End-to-End Encrypted</span>
                    </div>
                </motion.div>

                <div className="grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
                    {/* Officer Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="group"
                    >
                        <Link to="/officer/login" className="block">
                            <div className="relative overflow-hidden rounded-2xl border-2 border-green-200 bg-white p-8 shadow-xl transition-all hover:border-green-400 hover:shadow-2xl">
                                <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-green-100 blur-3xl"></div>

                                <div className="relative">
                                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8 text-white">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        </svg>
                                    </div>

                                    <h3 className="mb-3 text-2xl font-bold text-green-800">Officer Portal</h3>
                                    <p className="mb-6 text-gray-600">
                                        Access for field officers and authorized personnel
                                    </p>

                                    <div className="flex items-center text-green-600 transition-colors group-hover:text-green-700">
                                        <span className="font-semibold">Proceed to Login</span>
                                        <svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>

                    {/* Admin Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="group"
                    >
                        <Link to="/admin/login" className="block">
                            <div className="relative overflow-hidden rounded-2xl border-2 border-orange-200 bg-white p-8 shadow-xl transition-all hover:border-orange-400 hover:shadow-2xl">
                                <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-orange-100 blur-3xl"></div>

                                <div className="relative">
                                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8 text-white">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                                        </svg>
                                    </div>

                                    <h3 className="mb-3 text-2xl font-bold text-orange-800">Admin Portal</h3>
                                    <p className="mb-6 text-gray-600">
                                        Restricted access for system administrators only
                                    </p>

                                    <div className="flex items-center text-orange-600 transition-colors group-hover:text-orange-700">
                                        <span className="font-semibold">Proceed to Login</span>
                                        <svg className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                </div>

                {/* Footer Notice */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-12 text-center text-sm text-gray-600"
                >
                    <p>Unauthorized access is prohibited and will be prosecuted</p>
                </motion.div>
            </main>
        </div>
    )
}
