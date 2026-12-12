-- Datos semilla: restaurante demo "Fogón de la Abuela" (4 categorías, 15 platos)
-- y un segundo restaurante de prueba para los tests de RLS.
-- Cuentas:
--   demo@menuqr.app   / SaborCosteno2026   (Fogón de la Abuela)
--   prueba@menuqr.app / PruebaRLS2026      (La Otra Mesa, solo para tests)

do $$
declare
  v_demo uuid := '11111111-1111-4111-8111-111111111111';
  v_test uuid := '22222222-2222-4222-8222-222222222222';
  v_rest uuid := 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  v_rest2 uuid := 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  c_entradas uuid := gen_random_uuid();
  c_fuertes uuid := gen_random_uuid();
  c_bebidas uuid := gen_random_uuid();
  c_postres uuid := gen_random_uuid();
  u record;
begin
  for u in
    select * from (values
      (v_demo, 'demo@menuqr.app', 'SaborCosteno2026'),
      (v_test, 'prueba@menuqr.app', 'PruebaRLS2026')
    ) as t(id, email, pass)
  loop
    if not exists (select 1 from auth.users where id = u.id) then
      insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
        raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
        confirmation_token, recovery_token, email_change_token_new, email_change)
      values ('00000000-0000-0000-0000-000000000000', u.id, 'authenticated', 'authenticated', u.email,
        extensions.crypt(u.pass, extensions.gen_salt('bf')), now(),
        '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
      insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
      values (gen_random_uuid(), u.id, u.id::text, 'email',
        jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true), now(), now(), now());
    end if;
  end loop;

  delete from public.restaurants where id in (v_rest, v_rest2);

  insert into public.restaurants (id, owner_id, slug, name, primary_color, schedule, whatsapp, tables_count)
  values (v_rest, v_demo, 'fogon-de-la-abuela', 'Fogón de la Abuela', '#B4361C',
          'Lunes a domingo, 11:00 a. m. a 9:00 p. m.', '573001234567', 12),
         (v_rest2, v_test, 'la-otra-mesa', 'La Otra Mesa', '#1D4ED8', 'Todos los días', '', 5);

  insert into public.categories (id, restaurant_id, name, position) values
    (c_entradas, v_rest, 'Entradas', 0),
    (c_fuertes, v_rest, 'Platos fuertes', 1),
    (c_bebidas, v_rest, 'Bebidas', 2),
    (c_postres, v_rest, 'Postres', 3);

  insert into public.dishes (restaurant_id, category_id, name, description, price, image_url, available, position) values
    (v_rest, c_entradas, 'Arepa de huevo', 'Arepa frita rellena de huevo y carne molida, como en la playa.', 6000,
      'https://images.unsplash.com/photo-1587603366933-aa6947174c65?w=800&q=70&auto=format&fit=crop', true, 0),
    (v_rest, c_entradas, 'Carimañolas (3 unidades)', 'Masa de yuca rellena de queso costeño, fritas al momento.', 9000, null, true, 1),
    (v_rest, c_entradas, 'Patacones con hogao', 'Plátano verde frito con hogao casero y suero atollabuey.', 12000,
      'https://images.unsplash.com/photo-1633482783502-55eba4343399?w=800&q=70&auto=format&fit=crop', true, 2),
    (v_rest, c_entradas, 'Ceviche de camarón', 'Camarón en limón, cebolla morada, cilantro y salsa de la casa.', 22000,
      'https://images.unsplash.com/photo-1703876087427-0dbe3323711b?w=800&q=70&auto=format&fit=crop', true, 3),
    (v_rest, c_fuertes, 'Mojarra frita', 'Mojarra entera frita con arroz con coco, patacón y ensalada.', 38000,
      'https://images.unsplash.com/photo-1668839746861-d66c73802a47?w=800&q=70&auto=format&fit=crop', true, 0),
    (v_rest, c_fuertes, 'Sancocho de pescado', 'Caldo con bocachico, yuca, ñame y plátano. Incluye arroz.', 32000,
      'https://images.unsplash.com/photo-1616557938378-1128a35743a3?w=800&q=70&auto=format&fit=crop', true, 1),
    (v_rest, c_fuertes, 'Posta negra cartagenera', 'Carne en salsa dulce de panela con arroz con coco y puré.', 36000, null, true, 2),
    (v_rest, c_fuertes, 'Arroz con camarones', 'Arroz amarillo con camarones, verduras y patacón.', 34000, null, true, 3),
    (v_rest, c_fuertes, 'Pargo rojo al ajillo', 'Filete de pargo en mantequilla de ajo con arroz y ensalada.', 45000, null, false, 4),
    (v_rest, c_bebidas, 'Limonada de coco', 'Limón, leche de coco y hielo. Vaso grande.', 9000,
      'https://images.unsplash.com/photo-1507281549113-040fcfef650e?w=800&q=70&auto=format&fit=crop', true, 0),
    (v_rest, c_bebidas, 'Jugo de corozo', 'Jugo natural de corozo en agua o en leche.', 7000,
      'https://images.unsplash.com/photo-1586161714062-3e0d1815f4cf?w=800&q=70&auto=format&fit=crop', true, 1),
    (v_rest, c_bebidas, 'Agua de panela con limón', 'Bien fría, endulzada con panela.', 4000, null, true, 2),
    (v_rest, c_postres, 'Cocadas', 'Dulce de coco con panela, hecho en casa.', 5000, null, true, 0),
    (v_rest, c_postres, 'Enyucado', 'Torta de yuca, coco, queso costeño y anís.', 6000, null, true, 1),
    (v_rest, c_postres, 'Arroz con leche', 'Con canela y pasas.', 6000, null, false, 2);

  -- Restaurante de prueba (para comprobar que un dueño no ve datos de otro)
  insert into public.categories (id, restaurant_id, name, position)
  values ('cccccccc-cccc-4ccc-8ccc-cccccccccccc', v_rest2, 'Almuerzos', 0);
  insert into public.dishes (restaurant_id, category_id, name, price)
  values (v_rest2, 'cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'Corrientazo', 15000);
end $$;
