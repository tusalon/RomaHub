function HomePage({ initialParams }) {
  try {
    const top = MockData.listTopRated();
    const featured = MockData.listWeeklyFeatured();
    const showcase = MockData.listShowcaseProducts(8);
    const promotions = MockData.listPromotions(8);
    const allBusinesses = MockData.listBusinesses();

    const provinceCounts = React.useMemo(() => {
      // La cuadricula dice "Explora por provincia" y es de Cuba: Jaen o
      // Puerto Rico aqui descolocan. Esos negocios siguen saliendo en el
      // directorio y en la busqueda por nombre.
      const PROVINCIAS_CUBA = new Set(['Pinar del Río', 'Artemisa', 'La Habana', 'Mayabeque', 'Matanzas', 'Villa Clara', 'Cienfuegos', 'Sancti Spíritus', 'Ciego de Ávila', 'Camagüey', 'Las Tunas', 'Holguín', 'Granma', 'Santiago de Cuba', 'Guantánamo', 'Isla de la Juventud']);
      const counts = {};
      allBusinesses.forEach((b) => {
        const prov = b.ubicacion?.provincia || '';
        if (!prov || !PROVINCIAS_CUBA.has(prov)) return;
        if (!counts[prov]) counts[prov] = 0;
        counts[prov]++;
      });
      return Object.entries(counts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
    }, [allBusinesses]);

    return (
      <div data-name="home-page" data-file="pages/home/HomePage.js">
        <HomeHero initialParams={initialParams} data-name="home-hero" data-file="pages/home/HomePage.js" />

        <RadarPreciosPanel data-name="radar-precios-panel" data-file="pages/home/HomePage.js" />

        {promotions.length ? (
          <section className="section-rr" aria-labelledby="home-promotions-title" data-name="home-promotions">
            <div className="container-rr">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
                <div>
                  <p className="kicker-rr">Aprovecha ahora</p>
                  <h2 id="home-promotions-title" className="mt-1 h-section-rr">Ofertas por tiempo limitado</h2>
                  <p className="mt-2 sub-section-rr">Promociones activas de negocios de belleza en RomaHub.</p>
                </div>
                <button type="button" className="btn-rr btn-ghost-rr shrink-0" onClick={() => Navigation.goToSearch('', '', '', true)}>Ver negocios con ofertas</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {promotions.map((promotion) => <PromotionCard key={promotion.id} promotion={promotion} />)}
              </div>
            </div>
          </section>
        ) : null}

        {top.length > 0 ? (
          <BusinessRail
            title="Ranking"
            subtitle=""
            badge="Mejor valorados por clientas verificadas"
            items={top}
            emptyText="Aún no hay valoraciones verificadas."
            data-name="top-rated"
            data-file="pages/home/HomePage.js"
          />
        ) : null}

        <section className="section-rr" data-name="province-directory" data-file="pages/home/HomePage.js">
          <div className="container-rr" data-name="province-dir-inner" data-file="pages/home/HomePage.js">
            <span className="kicker-rr block mb-2" data-name="prov-badge" data-file="pages/home/HomePage.js">El mapa de la belleza en Cuba</span>
            <h2 className="h-section-rr" data-name="prov-title" data-file="pages/home/HomePage.js">Encuentra tu salón en el mapa</h2>
            <div className="mt-5" data-name="prov-mapa" data-file="pages/home/HomePage.js">
              <MapaCuba
                conteos={Object.fromEntries(provinceCounts.map((p) => [p.name, p.count]))}
                onProvincia={(nombre) => Navigation.goToSearch('', nombre)}
                data-name="mapa-cuba"
                data-file="pages/home/HomePage.js"
              />
            </div>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3" data-name="prov-grid" data-file="pages/home/HomePage.js">
              {provinceCounts.map((prov) => (
                <button
                  key={prov.name}
                  className="surface-rr p-4 text-left hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 group"
                  onClick={() => Navigation.goToSearch('', prov.name)}
                  data-name="prov-card"
                  data-file="pages/home/HomePage.js"
                >
                  <div className="flex items-center gap-2 mb-2" data-name="prov-head" data-file="pages/home/HomePage.js">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[rgba(104,24,49,0.08)]" data-name="prov-icon-wrap" data-file="pages/home/HomePage.js">
                      <div className="icon-map-pin text-base text-[#681831]" data-name="prov-icon" data-file="pages/home/HomePage.js"></div>
                    </div>
                  </div>
                  <p className="text-sm font-semibold group-hover:text-[#681831] transition-colors" data-name="prov-name" data-file="pages/home/HomePage.js">{prov.name}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1" data-name="prov-count" data-file="pages/home/HomePage.js">{prov.count} {prov.count === 1 ? 'negocio' : 'negocios'}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        <BusinessRail
          title="Más reservados"
          subtitle=""
          badge="Los más activos esta semana"
          items={featured}
          data-name="weekly-featured"
          data-file="pages/home/HomePage.js"
        />

        <AllBusinessesSection data-name="all-businesses-section" data-file="pages/home/HomePage.js" />

        <ProductShowcase
          title="Marketplace"
          badge="Productos y cursos"
          subtitle="Compra directo por WhatsApp con el negocio."
          items={showcase}
          verTodosHref="tienda.html"
          data-name="marketplace-showcase"
          data-file="pages/home/HomePage.js"
        />

        <NegociosTestimonios data-name="negocios-testimonios" data-file="pages/home/HomePage.js" />

        <section className="section-rr" data-name="home-trust" data-file="pages/home/HomePage.js">
          <div className="container-rr" data-name="home-trust-inner" data-file="pages/home/HomePage.js">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-name="trust-grid" data-file="pages/home/HomePage.js">
              <div className="surface-rr card-lift-rr p-5" data-name="trust-1" data-file="pages/home/HomePage.js">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[rgba(31,134,84,0.08)]" data-name="trust-1-iw" data-file="pages/home/HomePage.js">
                  <div className="icon-circle-check text-xl text-[#1F8654]" data-name="trust-1-i" data-file="pages/home/HomePage.js"></div>
                </div>
                <p className="mt-4 text-sm font-semibold" data-name="trust-1-t" data-file="pages/home/HomePage.js">Servicios publicados</p>
                <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed" data-name="trust-1-d" data-file="pages/home/HomePage.js">
                  Consulta los servicios activos y sus precios antes de abrir el perfil del negocio.
                </p>
              </div>

              <div className="surface-rr card-lift-rr p-5" data-name="trust-2" data-file="pages/home/HomePage.js">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[rgba(104,24,49,0.08)]" data-name="trust-2-iw" data-file="pages/home/HomePage.js">
                  <div className="icon-trophy text-xl text-[#681831]" data-name="trust-2-i" data-file="pages/home/HomePage.js"></div>
                </div>
                <p className="mt-4 text-sm font-semibold" data-name="trust-2-t" data-file="pages/home/HomePage.js">Negocios listos</p>
                <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed" data-name="trust-2-d" data-file="pages/home/HomePage.js">
                  En el directorio aparecen primero los negocios que ya tienen servicios disponibles.
                </p>
              </div>

              <div className="surface-rr card-lift-rr p-5" data-name="trust-3" data-file="pages/home/HomePage.js">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[rgba(104,24,49,0.08)]" data-name="trust-3-iw" data-file="pages/home/HomePage.js">
                  <div className="icon-map-pin text-xl text-[#681831]" data-name="trust-3-i" data-file="pages/home/HomePage.js"></div>
                </div>
                <p className="mt-4 text-sm font-semibold" data-name="trust-3-t" data-file="pages/home/HomePage.js">Directorio en crecimiento</p>
                <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed" data-name="trust-3-d" data-file="pages/home/HomePage.js">
                  Busca por provincia o municipio y descubre nuevos negocios de belleza en Cuba.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error('HomePage component error:', error);
    return null;
  }
}
