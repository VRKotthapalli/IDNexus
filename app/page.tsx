import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Shield,
  Users,
  Lock,
  Zap,
  CheckCircle,
  ArrowRight,
  Database,
  Globe,
} from 'lucide-react';

export default function HomePage() {
  const services = [
    {
      icon: Shield,
      title: 'Secure Identity Management',
      description:
        'Enterprise-grade security for managing user identities and access controls with advanced encryption and compliance standards.',
    },
    {
      icon: Users,
      title: 'Multi-Organization Support',
      description:
        'Seamlessly manage multiple organizations with role-based access control and centralized administration.',
    },
    {
      icon: Lock,
      title: 'Advanced Authentication',
      description:
        'Multi-factor authentication, SSO, and passwordless login options to keep your data secure.',
    },
    {
      icon: Database,
      title: 'Centralized Data Management',
      description:
        'Unified platform for storing, managing, and accessing identity data across your entire organization.',
    },
    {
      icon: Zap,
      title: 'Real-Time Synchronization',
      description:
        'Instant updates and synchronization across all systems and platforms for seamless operations.',
    },
    {
      icon: Globe,
      title: 'Cloud-Based Solution',
      description:
        'Scalable cloud infrastructure that grows with your business needs, accessible from anywhere.',
    },
  ];

  const features = [
    'Role-based access control (RBAC)',
    'Single Sign-On (SSO) integration',
    'Multi-factor authentication (MFA)',
    'Audit logs and compliance reporting',
    'API access and integrations',
    'Customizable user profiles',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50 py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Secure Identity Management
              <span className="text-primary-600 block mt-2">
                Made Simple
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              IDNexus provides enterprise-grade identity and access management
              solutions. Manage users, organizations, and permissions with
              confidence and ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="text-lg px-8 py-6">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive identity management solutions designed to meet your
              organization&apos;s unique needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <div className="flex flex-col items-start">
                    <div className="p-3 bg-primary-100 rounded-lg mb-4">
                      <Icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Everything You Need for
                  <span className="text-primary-600"> Secure Access</span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Our platform combines powerful features with an intuitive
                  interface, making identity management effortless for
                  administrators and end-users alike.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Card className="p-8 bg-gradient-to-br from-primary-50 to-white">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Security Level</span>
                      <span className="font-semibold text-primary-600">
                        Enterprise
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Uptime</span>
                      <span className="font-semibold text-primary-600">
                        99.9%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Compliance</span>
                      <span className="font-semibold text-primary-600">
                        SOC 2, GDPR
                      </span>
                    </div>
                    <div className="pt-6 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        Trusted by organizations worldwide to manage their
                        identity infrastructure securely and efficiently.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started with IDNexus in three simple steps
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Sign Up
                </h3>
                <p className="text-gray-600">
                  Create your account as an administrator or organization and
                  set up your profile
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Configure
                </h3>
                <p className="text-gray-600">
                  Set up your organization structure, roles, and access
                  permissions
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Manage
                </h3>
                <p className="text-gray-600">
                  Start managing users, identities, and access controls from
                  your dashboard
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join organizations worldwide who trust IDNexus for their identity
              management needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button
                  variant="secondary"
                  size="lg"
                  className="text-lg px-8 py-6"
                >
                  Create Free Account
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Have Questions?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We&apos;re here to help. Get in touch with our team to learn more
              about how IDNexus can benefit your organization.
            </p>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

