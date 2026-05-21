import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Users, Briefcase, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "wouter";

/**
 * GWD Cooperativa de Saúde - Home Page
 * Design: Scandinavian Minimalism with Teal-Blue to Green gradient
 * Focus: Attract cooperatives, present B2B services, serve as information portal
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663581352299/fUzboLXjnDcGERfMJm5ayb/gwd_logo.png"
              alt="GWD Logo"
              className="h-10 w-auto"
            />
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#cooperados" className="text-sm font-medium hover:text-primary transition-colors">
              Para Cooperados
            </a>
            <a href="#empresas" className="text-sm font-medium hover:text-primary transition-colors">
              Para Empresas
            </a>
            <a href="#sobre" className="text-sm font-medium hover:text-primary transition-colors">
              Sobre
            </a>
            <a href="#contato" className="text-sm font-medium hover:text-primary transition-colors">
              Contato
            </a>
          </nav>
          <Button className="gwd-button-primary">Entrar em Contato</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <div className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="gwd-accent-line"></div>
                <h1 className="gwd-heading-xl text-primary">
                  Saúde Cooperativa, Crescimento Compartilhado
                </h1>
              </div>
              <p className="gwd-body-lg max-w-xl">
                A GWD Cooperativa de Saúde une profissionais de saúde e empresas para criar um ecossistema de bem-estar, confiança e crescimento mútuo.
              </p>
              <div className="flex gap-4 pt-4">
                <Button className="gwd-button-primary">
                  Seja um Cooperado
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button className="gwd-button-secondary">
                  Solicitar Serviços
                </Button>
              </div>
            </div>
            <div className="relative h-96 md:h-full">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663581352299/fUzboLXjnDcGERfMJm5ayb/gwd_hero_banner-icdtVAMj2eB527Pu76ztjM.webp"
                alt="GWD Team"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="gwd-accent-line"></div>
            </div>
            <h2 className="gwd-heading-lg mb-4">Nossos Serviços</h2>
            <p className="gwd-body-lg max-w-2xl mx-auto">
              Soluções completas em saúde, bem-estar e apoio profissional para cooperados e empresas clientes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1: Physiotherapy */}
            <div className="gwd-card group">
              <div className="h-48 mb-4 overflow-hidden rounded-lg">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663581352299/fUzboLXjnDcGERfMJm5ayb/gwd_services_physiotherapy-bA9itjJYJS9URUBwq9XZoD.webp"
                  alt="Fisioterapia"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="gwd-heading-sm mb-2">Fisioterapia</h3>
              <p className="gwd-body mb-4">
                Reabilitação, prevenção de lesões e melhoria da mobilidade com profissionais qualificados.
              </p>
              <a href="#" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Saiba Mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Service 2: Nursing */}
            <div className="gwd-card group">
              <div className="h-48 mb-4 overflow-hidden rounded-lg">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663581352299/fUzboLXjnDcGERfMJm5ayb/gwd_services_nursing-W9aD3QUESgyPyUWqRLQKjv.webp"
                  alt="Enfermagem"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="gwd-heading-sm mb-2">Enfermagem e Cuidados</h3>
              <p className="gwd-body mb-4">
                Assistência de enfermagem, cuidados de saúde e suporte clínico para indivíduos e empresas.
              </p>
              <a href="#" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Saiba Mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Service 3: Wellness */}
            <div className="gwd-card group">
              <div className="h-48 mb-4 overflow-hidden rounded-lg">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663581352299/fUzboLXjnDcGERfMJm5ayb/gwd_services_wellness-fEaeMb4Cw7xuLkRmL6oa8o.webp"
                  alt="Bem-estar Corporativo"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="gwd-heading-sm mb-2">Bem-estar Corporativo</h3>
              <p className="gwd-body mb-4">
                Programas de saúde ocupacional, nutrição, educação em saúde e consultoria empresarial.
              </p>
              <a href="#" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Saiba Mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* For Cooperatives Section */}
      <section id="cooperados" className="py-20 bg-blue-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="gwd-accent-line"></div>
                <h2 className="gwd-heading-lg">Faça Parte da GWD</h2>
              </div>
              <p className="gwd-body-lg">
                Profissionais de saúde encontram na GWD um ambiente de crescimento, autonomia e apoio mútuo.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Comunidade Profissional</h3>
                    <p className="text-muted-foreground">Rede de profissionais qualificados e comprometidos.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Bem-estar Garantido</h3>
                    <p className="text-muted-foreground">Benefícios, apoio e desenvolvimento contínuo.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Oportunidades de Crescimento</h3>
                    <p className="text-muted-foreground">Projetos desafiadores e remuneração justa.</p>
                  </div>
                </div>
              </div>
              <Button className="gwd-button-primary">
                Conheça os Benefícios
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="relative h-96">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663581352299/fUzboLXjnDcGERfMJm5ayb/gwd_team_collaboration-EhPsu6E4unQzuxBBFFHxKG.webp"
                alt="GWD Team Collaboration"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* For Companies Section */}
      <section id="empresas" className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:order-2">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663581352299/fUzboLXjnDcGERfMJm5ayb/gwd_team_collaboration-EhPsu6E4unQzuxBBFFHxKG.webp"
                alt="Serviços Empresariais"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6 md:order-1">
              <div className="space-y-4">
                <div className="gwd-accent-line"></div>
                <h2 className="gwd-heading-lg">Soluções para Sua Empresa</h2>
              </div>
              <p className="gwd-body-lg">
                Oferecemos serviços de saúde e bem-estar corporativo com profissionais qualificados e comprometidos.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Saúde Ocupacional</h3>
                    <p className="text-muted-foreground">Programas de prevenção e bem-estar para seus colaboradores.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Equipe Especializada</h3>
                    <p className="text-muted-foreground">Profissionais qualificados em diversas áreas da saúde.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Flexibilidade e Confiabilidade</h3>
                    <p className="text-muted-foreground">Soluções customizadas conforme suas necessidades.</p>
                  </div>
                </div>
              </div>
              <Button className="gwd-button-primary">
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="gwd-accent-line"></div>
            </div>
            <h2 className="gwd-heading-lg mb-4">Sobre a GWD</h2>
            <p className="gwd-body-lg max-w-2xl mx-auto">
              Somos uma cooperativa de saúde comprometida com a excelência, a inclusão e o crescimento compartilhado.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-l-4 border-l-primary">
              <h3 className="gwd-heading-sm mb-3 text-primary">Missão</h3>
              <p className="gwd-body">
                Unir profissionais de saúde para oferecer serviços de qualidade, promovendo bem-estar, autonomia e crescimento mútuo.
              </p>
            </Card>
            <Card className="p-6 border-l-4 border-l-accent">
              <h3 className="gwd-heading-sm mb-3 text-accent">Visão</h3>
              <p className="gwd-body">
                Ser referência em cooperativismo de saúde, reconhecida pela excelência, inovação e impacto positivo na sociedade.
              </p>
            </Card>
            <Card className="p-6 border-l-4 border-l-primary">
              <h3 className="gwd-heading-sm mb-3 text-primary">Valores</h3>
              <p className="gwd-body">
                Confiança, transparência, solidariedade, profissionalismo e compromisso com o bem-estar de todos.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="gwd-accent-line"></div>
                <h2 className="gwd-heading-lg">Entre em Contato</h2>
              </div>
              <p className="gwd-body-lg">
                Tem dúvidas? Quer conhecer mais sobre a GWD? Estamos aqui para ajudar!
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">(47) 9737-6373</p>
                    <p className="text-muted-foreground">Disponível de seg. a sex., 8h às 18h</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">contato@gwdcoop.com.br</p>
                    <p className="text-muted-foreground">Responderemos em até 24 horas</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Joinville, SC</p>
                    <p className="text-muted-foreground">Rua Otto Benack, 632 - Bom Retiro</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="gwd-card">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Nome</label>
                  <input
                    type="text"
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Assunto</label>
                  <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Sou profissional de saúde</option>
                    <option>Sou empresa interessada</option>
                    <option>Dúvida geral</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Mensagem</label>
                  <textarea
                    placeholder="Sua mensagem aqui..."
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>
                <Button className="gwd-button-primary w-full">
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">GWD Cooperativa</h4>
              <p className="text-white/70 text-sm">
                Saúde cooperativa, crescimento compartilhado.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#cooperados" className="hover:text-white transition-colors">Para Cooperados</a></li>
                <li><a href="#empresas" className="hover:text-white transition-colors">Para Empresas</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>(47) 9737-6373</li>
                <li>contato@gwdcoop.com.br</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Redes Sociais</h4>
              <div className="flex gap-4">
                <a href="#" className="text-white/70 hover:text-white transition-colors">Facebook</a>
                <a href="#" className="text-white/70 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-white/70 hover:text-white transition-colors">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/70">
            <p>&copy; 2026 GWD Cooperativa de Saúde. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
