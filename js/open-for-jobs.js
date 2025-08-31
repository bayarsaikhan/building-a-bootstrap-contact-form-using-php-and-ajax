(function(){
  'use strict';

  /**
   * Sample dataset — replace with API later.
   */
  var talents = [
    {
      id: 't1',
      name: 'Nomin Erdene',
      title: 'Senior Frontend Engineer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
      summary: '7+ years building delightful web apps. Specialized in React, TypeScript, design systems, and high‑performance UI.',
      availability: 'Immediate',
      contactUrl: 'mailto:nomin@example.com',
      profileUrl: 'https://example.com/nomin',
      tags: ['React', 'TypeScript', 'Next.js', 'Design Systems', 'GraphQL'],
      logos: [
        { name: 'Lambda', url: 'https://lambda.global/favicon.ico' },
        { name: 'Google', url: 'https://logo.clearbit.com/google.com' },
        { name: 'USTH', url: 'https://logo.clearbit.com/usth.edu.vn' }
      ],
      badges: ['Top 3% Talent', 'Remote‑Ready'],
      media: [
        { type: 'img', url: 'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1200&auto=format&fit=crop' },
        { type: 'img', url: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1200&auto=format&fit=crop' }
      ],
      role: 'Frontend Engineer',
      location: 'APAC (UTC+7 to +10)'
    },
    {
      id: 't2',
      name: 'Temuulen Bat',
      title: 'Full‑stack Engineer',
      avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop',
      summary: 'Builds scalable backends and elegant frontends. Node.js, PostgreSQL, React, and cloud‑native ops.',
      availability: '2 weeks',
      contactUrl: 'mailto:temuulen@example.com',
      profileUrl: 'https://example.com/temuulen',
      tags: ['Node.js', 'PostgreSQL', 'React', 'Kubernetes', 'AWS'],
      logos: [
        { name: 'AWS', url: 'https://logo.clearbit.com/aws.amazon.com' },
        { name: 'MUI', url: 'https://logo.clearbit.com/mui.com' },
        { name: 'NUM', url: 'https://logo.clearbit.com/num.edu.mn' }
      ],
      badges: ['Mentor', 'Contract Friendly'],
      media: [
        { type: 'img', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop' },
        { type: 'img', url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop' }
      ],
      role: 'Full‑stack Engineer',
      location: 'EMEA (UTC-1 to +3)'
    },
    {
      id: 't3',
      name: 'Anu Nyam',
      title: 'Product Designer',
      avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop',
      summary: 'Product designer focused on accessibility, brand systems, and prototyping. Ex‑Fintech, ex‑Edtech.',
      availability: '1 month',
      contactUrl: 'mailto:anu@example.com',
      profileUrl: 'https://example.com/anu',
      tags: ['Figma', 'Prototyping', 'UX Research', 'Design Tokens', 'Motion'],
      logos: [
        { name: 'Figma', url: 'https://logo.clearbit.com/figma.com' },
        { name: 'Stripe', url: 'https://logo.clearbit.com/stripe.com' },
        { name: 'Harvard', url: 'https://logo.clearbit.com/harvard.edu' }
      ],
      badges: ['Portfolio Inside', 'Open to Relocation'],
      media: [
        { type: 'img', url: 'https://images.unsplash.com/photo-1553102671-14eec1d8a6ae?q=80&w=1200&auto=format&fit=crop' }
      ],
      role: 'Product Designer',
      location: 'Americas (UTC-8 to -3)'
    }
  ];

  function createElement(tag, className, attrs) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (attrs) Object.keys(attrs).forEach(function(key){ el.setAttribute(key, attrs[key]); });
    return el;
  }

  function buildLogos(container, logos) {
    logos.forEach(function(l){
      var chip = createElement('div', 'ofj-logo-chip');
      var img = createElement('img'); img.src = l.url; img.alt = l.name;
      var span = createElement('span'); span.textContent = l.name;
      chip.appendChild(img); chip.appendChild(span);
      container.appendChild(chip);
    });
  }

  function buildTags(container, tags) {
    tags.forEach(function(t){
      var tag = createElement('span', 'ofj-tag');
      tag.textContent = t;
      container.appendChild(tag);
    });
  }

  function buildBadges(container, badges) {
    badges.forEach(function(b){
      var badge = createElement('span', 'ofj-badge');
      badge.textContent = b;
      container.appendChild(badge);
    });
  }

  function buildCarousel(container, media) {
    media.forEach(function(m){
      if (m.type === 'img') {
        var img = createElement('img'); img.src = m.url; img.alt = '';
        container.appendChild(img);
      } else if (m.type === 'video') {
        var video = createElement('video');
        video.src = m.url; video.autoplay = true; video.loop = true; video.muted = true; video.playsInline = true;
        container.appendChild(video);
      }
    });
  }

  function renderTalents(data) {
    var grid = document.getElementById('ofj-grid');
    grid.innerHTML = '';
    var tpl = document.getElementById('talent-card-template');

    data.forEach(function(t){
      var node = tpl.content.cloneNode(true);
      var card = node.querySelector('.ofj-card');
      var avatar = node.querySelector('.ofj-card__avatar');
      var name = node.querySelector('.ofj-card__name');
      var title = node.querySelector('.ofj-card__title');
      var summary = node.querySelector('.ofj-card__summary');
      var availability = node.querySelector('.ofj-card__availability');
      var logos = node.querySelector('.ofj-card__logos');
      var tags = node.querySelector('.ofj-card__tags');
      var badges = node.querySelector('.ofj-card__badges');
      var carousel = node.querySelector('.ofj-card__carousel');
      var contact = node.querySelector('.ofj-action-contact');
      var profile = node.querySelector('.ofj-action-profile');

      avatar.src = t.avatar;
      name.textContent = t.name;
      title.textContent = t.title;
      summary.textContent = t.summary;
      availability.textContent = t.availability;
      contact.href = t.contactUrl;
      profile.href = t.profileUrl;

      buildLogos(logos, t.logos || []);
      buildTags(tags, t.tags || []);
      buildBadges(badges, t.badges || []);
      buildCarousel(carousel, t.media || []);

      grid.appendChild(node);
    });
  }

  function applyFilters() {
    var role = document.getElementById('filter-role').value.trim();
    var skills = document.getElementById('filter-skills').value.trim().toLowerCase();
    var loc = document.getElementById('filter-location').value.trim();
    var avail = document.getElementById('filter-availability').value.trim();
    var text = document.getElementById('filter-search').value.trim().toLowerCase();

    var result = talents.filter(function(t){
      if (role && t.role !== role) return false;
      if (loc && t.location !== loc) return false;
      if (avail && t.availability !== avail) return false;
      if (skills) {
        var hasSkill = (t.tags || []).some(function(s){ return s.toLowerCase().indexOf(skills) !== -1; });
        if (!hasSkill) return false;
      }
      if (text) {
        var hay = (t.name + ' ' + t.title + ' ' + (t.summary||'')).toLowerCase();
        if (hay.indexOf(text) === -1) return false;
      }
      return true;
    });

    renderTalents(result);
  }

  function bindFilters() {
    ['filter-role','filter-skills','filter-location','filter-availability','filter-search']
      .forEach(function(id){ document.getElementById(id).addEventListener('input', applyFilters); });
  }

  document.addEventListener('DOMContentLoaded', function(){
    renderTalents(talents);
    bindFilters();
  });
})();

