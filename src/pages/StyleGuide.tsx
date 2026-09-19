import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, MenuItem, SectionDivider, ImageFrame, Input, Textarea, Label } from '@/components/sol9';
import SEO from '@/components/SEO';

/* ═══════════════════════════════════════════════════════════════════════════
   SOL 9 STYLE GUIDE
   Visual system and component library showcase
   ═══════════════════════════════════════════════════════════════════════════ */

const StyleGuide = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Style Guide | SOL9"
        description="Internal SOL9 visual system and component library."
        canonical="https://solgroup.co.th/style-guide"
        noindex
      />
      {/* Header */}
      <header className="py-8 border-b border-border">
        <div className="container-wide">
          <h1 className="font-display text-3xl text-foreground">SOL9</h1>
          <p className="mt-2 text-muted-foreground">Visual System & Component Library</p>
        </div>
      </header>

      <main className="container-wide py-16 space-y-24">
        
        {/* ═══════════════════════════════════════════════════════════════════
            COLOR PALETTE
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Design System</Label>
          <h2 className="display-section mt-3 mb-8">Color Palette</h2>
          
          <div className="grid gap-8">
            {/* Palette ratios explanation */}
            <div className="p-6 bg-surface border border-border-subtle">
              <p className="body-lead mb-4">Palette Ratios:</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">60–65%</strong> Deep Navy / Charcoal — primary surfaces, text on light</li>
                <li><strong className="text-foreground">25–30%</strong> Off-white / Sand — secondary surfaces, text on dark</li>
                <li><strong className="text-foreground">10%</strong> Dark Green — accent details, banquettes, plants</li>
                <li><strong className="text-highlight">5%</strong> Bronze / Copper — <em>highlight only</em>: underlines, corner rules, focus rings</li>
              </ul>
            </div>
            
            {/* Navy (60-65%) */}
            <div>
              <h3 className="display-sub mb-4">Navy — 60–65%</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="h-24 bg-navy-deep" />
                  <p className="mt-2 text-sm font-medium">Navy Deep</p>
                  <p className="text-xs text-muted-foreground">#0c1015 · HSL 215 30% 6%</p>
                </div>
                <div>
                  <div className="h-24 bg-navy" />
                  <p className="mt-2 text-sm font-medium">Navy</p>
                  <p className="text-xs text-muted-foreground">#161c24 · HSL 214 22% 11%</p>
                </div>
                <div>
                  <div className="h-24 bg-navy-muted" />
                  <p className="mt-2 text-sm font-medium">Navy Muted</p>
                  <p className="text-xs text-muted-foreground">#252d38 · HSL 213 18% 18%</p>
                </div>
              </div>
            </div>
            
            {/* Off-white / Sand (25-30%) */}
            <div>
              <h3 className="display-sub mb-4">Off-white / Sand — 25–30%</h3>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <div className="h-24 bg-off-white border border-border" />
                  <p className="mt-2 text-sm font-medium">Off-white</p>
                  <p className="text-xs text-muted-foreground">#f7f5f2 · HSL 36 25% 96%</p>
                </div>
                <div>
                  <div className="h-24 bg-cream border border-border" />
                  <p className="mt-2 text-sm font-medium">Cream</p>
                  <p className="text-xs text-muted-foreground">#f0ece6 · HSL 35 23% 92%</p>
                </div>
                <div>
                  <div className="h-24 bg-sand border border-border" />
                  <p className="mt-2 text-sm font-medium">Sand</p>
                  <p className="text-xs text-muted-foreground">#e8e2d9 · HSL 32 18% 88%</p>
                </div>
                <div>
                  <div className="h-24 bg-stone border border-border" />
                  <p className="mt-2 text-sm font-medium">Stone</p>
                  <p className="text-xs text-muted-foreground">#ddd5c9 · HSL 30 14% 82%</p>
                </div>
              </div>
            </div>
            
            {/* Green (10%) */}
            <div>
              <h3 className="display-sub mb-4">Dark Green — 10%</h3>
              <div className="grid grid-cols-2 gap-4 max-w-md">
                <div>
                  <div className="h-24 bg-green-deep" />
                  <p className="mt-2 text-sm font-medium">Green Deep</p>
                  <p className="text-xs text-muted-foreground">#1e3328 · HSL 156 28% 16%</p>
                </div>
                <div>
                  <div className="h-24 bg-forest" />
                  <p className="mt-2 text-sm font-medium">Forest</p>
                  <p className="text-xs text-muted-foreground">#2a4538 · HSL 150 25% 22%</p>
                </div>
              </div>
            </div>
            
            {/* Bronze (5%) */}
            <div>
              <h3 className="display-sub mb-4">Bronze — 5% <span className="text-highlight text-sm">(Highlight Only)</span></h3>
              <div className="grid grid-cols-2 gap-4 max-w-md">
                <div>
                  <div className="h-24 bg-bronze" />
                  <p className="mt-2 text-sm font-medium">Bronze</p>
                  <p className="text-xs text-muted-foreground">#a07850 · HSL 28 35% 47%</p>
                </div>
                <div>
                  <div className="h-24 bg-copper" />
                  <p className="mt-2 text-sm font-medium">Copper</p>
                  <p className="text-xs text-muted-foreground">#8c6a45 · HSL 26 35% 41%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            TYPOGRAPHY
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Typography</Label>
          <h2 className="display-section mt-3 mb-8">Type Scale</h2>
          
          <div className="space-y-12">
            {/* Font pairings */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 bg-surface border border-border-subtle">
                <p className="font-ui text-xs uppercase tracking-widest text-muted-foreground mb-3">Display</p>
                <p className="font-display text-3xl">Cormorant Infant</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Strong editorial serif. Reserved for hero moments and major display type.
                </p>
              </div>
              <div className="p-6 bg-surface border border-border-subtle">
                <p className="font-ui text-xs uppercase tracking-widest text-muted-foreground mb-3">Secondary</p>
                <p className="font-secondary text-3xl">Cormorant Infant</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Refined editorial serif for section headings and smaller display type.
                </p>
              </div>
              <div className="p-6 bg-surface border border-border-subtle">
                <p className="font-ui text-xs uppercase tracking-widest text-muted-foreground mb-3">Body</p>
                <p className="font-body text-3xl font-light">Fraunces</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Warm serif for body copy, prose, and long-form editorial text.
                </p>
              </div>
              <div className="p-6 bg-surface border border-border-subtle">
                <p className="font-ui text-xs uppercase tracking-widest text-muted-foreground mb-3">UI / Label</p>
                <p className="font-ui text-3xl">Jost</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Clean sans-serif for UI, labels, buttons, navigation, tags, and meta text.
                </p>
              </div>
            </div>
            
            {/* Type scale examples */}
            <div className="space-y-6">
              <div className="pb-6 border-b border-border-subtle">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">display-hero</span>
                <p className="display-hero mt-2">SOL9</p>
              </div>
              <div className="pb-6 border-b border-border-subtle">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">display-section</span>
                <p className="display-section mt-2">The Menu</p>
              </div>
              <div className="pb-6 border-b border-border-subtle">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">display-sub</span>
                <p className="display-sub mt-2">Social House</p>
              </div>
              <div className="pb-6 border-b border-border-subtle">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">display-item</span>
                <p className="display-item mt-2">Margherita</p>
              </div>
              <div className="pb-6 border-b border-border-subtle">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">body-lead</span>
                <p className="body-lead mt-2">Where Thonglor Gathers.</p>
              </div>
              <div className="pb-6 border-b border-border-subtle">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">body-base</span>
                <p className="body-base mt-2">SOL9 sits under Somerset Thonglor, bringing Mediterranean and Southern European soulfood to one of Bangkok's most vibrant districts.</p>
              </div>
              <div className="pb-6 border-b border-border-subtle">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">label</span>
                <Label className="mt-2 block">The Concept</Label>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            BUTTONS
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Components</Label>
          <h2 className="display-section mt-3 mb-8">Buttons</h2>
          
          <div className="space-y-12">
            {/* Light background buttons */}
            <div>
              <h3 className="display-sub mb-6">On Light Background</h3>
              <div className="flex flex-wrap items-center gap-6">
                <Button variant="primary">Book a Table</Button>
                <Button variant="secondary">View Menu</Button>
                <Button variant="ghost">Learn More</Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Button variant="primary" size="small">Small</Button>
                <Button variant="primary" size="default">Default</Button>
                <Button variant="primary" size="large">Large</Button>
              </div>
            </div>
            
            {/* Dark background buttons */}
            <div className="dark-section p-8 -mx-4 md:-mx-8">
              <h3 className="display-sub mb-6 text-off-white">On Dark Background</h3>
              <div className="flex flex-wrap items-center gap-6">
                <Button variant="primary">Book a Table</Button>
                <Button variant="secondary">View Menu</Button>
                <Button variant="ghost">Learn More</Button>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            CARDS
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Components</Label>
          <h2 className="display-section mt-3 mb-8">Cards</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card variant="base">
              <CardHeader>
                <CardTitle>Base Card</CardTitle>
                <CardDescription>Simple card with subtle border. Hover to see border darken.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Card content goes here.</p>
              </CardContent>
            </Card>
            
            <Card variant="accent">
              <CardHeader>
                <CardTitle>Accent Card</CardTitle>
                <CardDescription>Bronze top-left corner rule appears on hover.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Card content goes here.</p>
              </CardContent>
            </Card>
            
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
                <CardDescription>Subtle shadow that grows on hover.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Card content goes here.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            MENU ITEMS
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Components</Label>
          <h2 className="display-section mt-3 mb-8">Menu Items</h2>
          
          <div className="max-w-2xl">
            <MenuItem 
              name="Margherita"
              description="San Marzano, fior di latte, basil, olive oil"
              price="฿320"
            />
            <MenuItem 
              name="Burrata"
              description="Burrata, cherry tomatoes, pesto, pine nuts"
              price="฿480"
              tag="Popular"
            />
            <MenuItem 
              name="Diavola"
              description="Spicy salami, mozzarella, chilli oil"
              price="฿380"
            />
            <MenuItem 
              name="Funghi"
              description="Wild mushrooms, truffle cream, fontina"
              price="฿420"
            />
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            DIVIDERS
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Components</Label>
          <h2 className="display-section mt-3 mb-8">Section Dividers</h2>
          
          <div className="space-y-12">
            <div>
              <p className="text-sm text-muted-foreground mb-4">Full width</p>
              <SectionDivider variant="full" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-4">Bronze accent (use sparingly)</p>
              <SectionDivider variant="accent" />
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            IMAGE FRAMES
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Components</Label>
          <h2 className="display-section mt-3 mb-8">Image Frames</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <ImageFrame 
                variant="base"
                aspectRatio="portrait"
                src="/gallery-1.jpg"
                alt="Pizza oven"
              />
              <p className="mt-3 text-sm text-muted-foreground">Base — zoom on hover</p>
            </div>
            <div>
              <ImageFrame 
                variant="accent"
                aspectRatio="portrait"
                src="/gallery-2.jpg"
                alt="Wine display"
              />
              <p className="mt-3 text-sm text-muted-foreground">Accent — bronze rule on hover</p>
            </div>
            <div>
              <ImageFrame 
                variant="overlay"
                aspectRatio="portrait"
                src="/gallery-3.jpg"
                alt="Interior"
              />
              <p className="mt-3 text-sm text-muted-foreground">Overlay — for text placement</p>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            FORM INPUTS
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Components</Label>
          <h2 className="display-section mt-3 mb-8">Form Inputs</h2>
          
          <div className="max-w-md space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <Input placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input type="email" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <Textarea placeholder="Tell us about your event..." />
            </div>
            <Button variant="primary">Submit Enquiry</Button>
          </div>
          
          {/* Dark section inputs */}
          <div className="dark-section p-8 mt-12 -mx-4 md:-mx-8">
            <h3 className="display-sub mb-6 text-off-white">On Dark Background</h3>
            <div className="max-w-md space-y-6">
              <Input placeholder="Your email" className="border-off-white/20 text-off-white placeholder:text-off-white/50 hover:border-off-white/40 focus:border-bronze" />
              <Button variant="primary">Subscribe</Button>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            EXAMPLE: HERO
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Example Components</Label>
          <h2 className="display-section mt-3 mb-8">Hero Section</h2>
          
          <div className="dark-section relative -mx-4 md:-mx-8 min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
              <img 
                src="/hero-bg.jpg" 
                alt="" 
                className="w-full h-full object-cover opacity-40 sepia-[0.05] saturate-[0.95]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/40 via-navy-deep/60 to-navy-deep" />
            </div>
            
            {/* Content */}
            <div className="relative z-10 text-center px-6">
              <Label className="mb-6 block">Social House · Thonglor</Label>
              <h1 className="display-hero text-off-white mb-6">SOL9</h1>
              <p className="display-sub text-off-white/80 max-w-lg mx-auto mb-10">
                Where Thonglor Gathers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="primary">Book a Table</Button>
                <Button variant="secondary">View Menu</Button>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            EXAMPLE: NAVIGATION
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Example Components</Label>
          <h2 className="display-section mt-3 mb-8">Navigation</h2>
          
          {/* Light nav */}
          <div className="border border-border p-4 mb-6">
            <nav className="flex items-center justify-between">
              <a href="#" className="font-display text-2xl text-foreground">SOL9</a>
              <ul className="hidden md:flex items-center gap-8">
                <li><a href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Concept</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Menu</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Drinks</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Events</a></li>
                <li><a href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Contact</a></li>
              </ul>
              <Button variant="primary" size="small">Book a Table</Button>
            </nav>
          </div>
          
          {/* Dark nav */}
          <div className="dark-section p-4">
            <nav className="flex items-center justify-between">
              <a href="#" className="font-display text-2xl text-off-white">SOL9</a>
              <ul className="hidden md:flex items-center gap-8">
                <li><a href="#" className="text-sm text-off-white/70 hover:text-off-white transition-colors">Concept</a></li>
                <li><a href="#" className="text-sm text-off-white/70 hover:text-off-white transition-colors">Menu</a></li>
                <li><a href="#" className="text-sm text-off-white/70 hover:text-off-white transition-colors">Drinks</a></li>
                <li><a href="#" className="text-sm text-off-white/70 hover:text-off-white transition-colors">Events</a></li>
                <li><a href="#" className="text-sm text-off-white/70 hover:text-off-white transition-colors">Contact</a></li>
              </ul>
              <Button variant="primary" size="small">Book a Table</Button>
            </nav>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            EXAMPLE: MENU GRID
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Example Components</Label>
          <h2 className="display-section mt-3 mb-8">Menu Grid</h2>
          
          <div className="dark-section p-8 md:p-12 -mx-4 md:-mx-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Pizza column */}
              <div>
                <h3 className="font-display text-2xl text-off-white mb-6 pb-4 border-b border-off-white/20">Pizza</h3>
                <div className="space-y-0">
                  <div className="menu-item border-off-white/10 hover:border-bronze/40">
                    <div className="flex-1">
                      <h4 className="menu-item-name text-off-white group-hover:text-highlight">Margherita</h4>
                      <p className="menu-item-desc text-off-white/60">San Marzano, fior di latte, basil, olive oil</p>
                    </div>
                    <span className="menu-item-price text-off-white">฿320</span>
                  </div>
                  <div className="menu-item border-off-white/10 hover:border-bronze/40">
                    <div className="flex-1">
                      <h4 className="menu-item-name text-off-white">Diavola</h4>
                      <p className="menu-item-desc text-off-white/60">Spicy salami, mozzarella, chilli oil</p>
                    </div>
                    <span className="menu-item-price text-off-white">฿380</span>
                  </div>
                  <div className="menu-item border-off-white/10 hover:border-bronze/40">
                    <div className="flex-1">
                      <h4 className="menu-item-name text-off-white">Funghi</h4>
                      <p className="menu-item-desc text-off-white/60">Wild mushrooms, truffle cream, fontina</p>
                    </div>
                    <span className="menu-item-price text-off-white">฿420</span>
                  </div>
                </div>
              </div>
              
              {/* Small plates column */}
              <div>
                <h3 className="font-display text-2xl text-off-white mb-6 pb-4 border-b border-off-white/20">Small Plates</h3>
                <div className="space-y-0">
                  <div className="menu-item border-off-white/10 hover:border-bronze/40">
                    <div className="flex-1">
                      <h4 className="menu-item-name text-off-white">Burrata</h4>
                      <p className="menu-item-desc text-off-white/60">With heirloom tomatoes and basil oil</p>
                    </div>
                    <span className="menu-item-price text-off-white">฿380</span>
                  </div>
                  <div className="menu-item border-off-white/10 hover:border-bronze/40">
                    <div className="flex-1">
                      <h4 className="menu-item-name text-off-white">Carpaccio</h4>
                      <p className="menu-item-desc text-off-white/60">Beef tenderloin, rocket, parmesan, truffle</p>
                    </div>
                    <span className="menu-item-price text-off-white">฿450</span>
                  </div>
                  <div className="menu-item border-off-white/10 hover:border-bronze/40">
                    <div className="flex-1">
                      <h4 className="menu-item-name text-off-white">Arancini</h4>
                      <p className="menu-item-desc text-off-white/60">Saffron risotto balls, nduja aioli</p>
                    </div>
                    <span className="menu-item-price text-off-white">฿280</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            EXAMPLE: WINE LIST PREVIEW
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Example Components</Label>
          <h2 className="display-section mt-3 mb-8">Wine List Preview</h2>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Label className="mb-4 block">The Drinks</Label>
              <h3 className="display-section mb-6">Wine is the engine.</h3>
              <p className="body-lead mb-8">
                Our list is built for exploration. Southern European in spirit, open by the glass, 
                with a strong by-the-glass program.
              </p>
              
              <SectionDivider variant="accent" className="mb-8" />
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-display text-lg mb-3">Sparkling</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Prosecco, Veneto</li>
                    <li>Champagne, Ruinart</li>
                    <li>Crémant de Loire</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-lg mb-3">Red</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Chianti Classico</li>
                    <li>Barolo, Piedmont</li>
                    <li>Côtes du Rhône</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-surface border-l-2 border-bronze">
                <p className="text-sm text-muted-foreground">
                  <span className="text-highlight font-medium">By the glass</span> — 15+ wines available nightly
                </p>
              </div>
            </div>
            
            <ImageFrame 
              variant="accent"
              aspectRatio="portrait"
              src="/wine-image.jpg"
              alt="Wine selection"
            />
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            EXAMPLE: EVENT ENQUIRY FORM
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Example Components</Label>
          <h2 className="display-section mt-3 mb-8">Event Enquiry Form</h2>
          
          <div className="dark-section p-8 md:p-12 -mx-4 md:-mx-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <div>
                <Label className="mb-4 block">Private Gatherings</Label>
                <h3 className="display-section text-off-white mb-6">Your night, your way.</h3>
                <p className="body-lead text-off-white/70 mb-8">
                  From long lunches to a full house. Two floors, dedicated service, 
                  and menus shaped by the chef around your gathering.
                </p>
                
                <ul className="space-y-3">
                  {['Private dining up to 24 guests', 'The Upper House and The Garden', 'Menus shaped by the chef', 'from first pour to final toast'].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-off-white/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-bronze mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-off-white/70 mb-2">Name</label>
                    <Input 
                      placeholder="Your name" 
                      className="border-off-white/20 text-off-white placeholder:text-off-white/40 hover:border-off-white/40 focus:border-bronze"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-off-white/70 mb-2">Email</label>
                    <Input 
                      type="email"
                      placeholder="your@email.com" 
                      className="border-off-white/20 text-off-white placeholder:text-off-white/40 hover:border-off-white/40 focus:border-bronze"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-off-white/70 mb-2">Date</label>
                    <Input 
                      type="date"
                      className="border-off-white/20 text-off-white placeholder:text-off-white/40 hover:border-off-white/40 focus:border-bronze"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-off-white/70 mb-2">Guests</label>
                    <Input 
                      type="number"
                      placeholder="Number of guests" 
                      className="border-off-white/20 text-off-white placeholder:text-off-white/40 hover:border-off-white/40 focus:border-bronze"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-off-white/70 mb-2">Message</label>
                  <Textarea 
                    placeholder="Tell us about your event..." 
                    className="border-off-white/20 text-off-white placeholder:text-off-white/40 hover:border-off-white/40 focus:border-bronze"
                  />
                </div>
                <Button variant="primary">Submit Enquiry</Button>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider variant="spaced" />

        {/* ═══════════════════════════════════════════════════════════════════
            EXAMPLE: FOOTER
            ═══════════════════════════════════════════════════════════════════ */}
        <section>
          <Label>Example Components</Label>
          <h2 className="display-section mt-3 mb-8">Footer</h2>
          
          <footer className="dark-section p-8 md:p-12 -mx-4 md:-mx-8">
            {/* Newsletter */}
            <div className="text-center pb-12 border-b border-off-white/10">
              <h3 className="font-display text-2xl text-off-white mb-4">Stay in the loop.</h3>
              <p className="text-off-white/60 mb-6 max-w-md mx-auto">
                Monthly updates on new wines, events, and what's cooking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input 
                  placeholder="Your email" 
                  className="flex-1 border-off-white/20 text-off-white placeholder:text-off-white/40 hover:border-off-white/40 focus:border-bronze"
                />
                <Button variant="primary">Subscribe</Button>
              </div>
            </div>
            
            {/* Footer content */}
            <div className="pt-12 grid md:grid-cols-3 gap-12">
              <div>
                <h2 className="font-display text-3xl text-off-white mb-4">SOL9</h2>
                <p className="text-off-white/60 text-sm">
                  Social House<br />
                  Thonglor, Bangkok
                </p>
              </div>
              
              <div className="flex flex-col gap-3">
                <a href="#" className="text-off-white/60 hover:text-off-white transition-colors text-sm">Concept</a>
                <a href="#" className="text-off-white/60 hover:text-off-white transition-colors text-sm">Menu</a>
                <a href="#" className="text-off-white/60 hover:text-off-white transition-colors text-sm">Private Gatherings</a>
                <a href="#" className="text-off-white/60 hover:text-off-white transition-colors text-sm">Contact</a>
              </div>
              
              <div className="flex flex-col gap-3">
                <a href="#" className="text-off-white/60 hover:text-off-white transition-colors text-sm">Instagram</a>
                <a href="#" className="text-off-white/60 hover:text-off-white transition-colors text-sm">Facebook</a>
                <a href="tel:+66828747990" className="text-off-white/60 hover:text-off-white transition-colors text-sm">+66 82 874 7990</a>
              </div>
            </div>
            
            {/* Copyright */}
            <div className="mt-12 pt-8 border-t border-off-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-off-white/40 text-xs">© 2026 SOL9. All rights reserved.</p>
              <p className="text-off-white/40 text-xs">Somerset Thonglor, Bangkok</p>
            </div>
          </footer>
        </section>

      </main>
    </div>
  );
};

export default StyleGuide;