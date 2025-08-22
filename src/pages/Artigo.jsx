import { useParams } from "react-router"

const container = {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    minHeigth: "100vh",
    justifyContent: "center"
}
const articleStyle = {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    maxWidth: "720px",
    margin: "20px auto",
    backgroundColor: "#fafafa"
  };

const titleStyle = {
fontSize: "20px",
fontWeight: "bold",
marginBottom: "10px",
color: "#222"
};

const textStyle = {
fontSize: "14px",
lineHeight: "1.5",
marginBottom: "12px",
color: "#555"
};

const buttonStyle = {
display: "inline-block",
padding: "8px 12px",
backgroundColor: "#1e40af",
color: "#fff",
textDecoration: "none",
borderRadius: "4px",
fontSize: "14px"
};

export function ArtigoPage() {
    const parametros = useParams()

    console.log(parametros)
    
    return (
        <>
            <div style={container}>
                <article style={articleStyle}>
                    <h2 style={titleStyle}>Exemplo de Artigo</h2>
                    <p style={textStyle}>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus voluptates eveniet rerum reiciendis at veniam odio beatae eligendi error perspiciatis recusandae quis velit quo magni blanditiis cumque, quibusdam suscipit libero!
                        Omnis, dicta. Fugiat accusantium soluta tempore cum? Consequatur aspernatur excepturi illum sed, culpa animi nesciunt qui dignissimos magnam odio, suscipit eaque accusamus ipsum vero quaerat officia sequi odit. In, molestias.
                        Delectus temporibus fuga officia, mollitia incidunt est tenetur reiciendis modi quod excepturi molestiae ex atque dolore, voluptas fugiat expedita nam nesciunt dolorem, natus culpa saepe doloremque aperiam rem? Dolorem, doloribus.
                        Officia aspernatur optio inventore nobis quos porro mollitia nesciunt deleniti reprehenderit repudiandae quod iusto vero nemo, id, modi, ratione sed. Beatae enim explicabo aspernatur laudantium eos cupiditate autem ab porro?
                        Doloremque itaque, impedit velit nisi rerum cum sint sed, facere id, voluptatem cupiditate dignissimos? Accusamus totam delectus porro, minima, eius laborum esse impedit dignissimos, minus aspernatur consequuntur nemo blanditiis dicta!
                        Facere excepturi rerum veritatis beatae consectetur deleniti magni animi ipsa, quidem repellat, porro at. Temporibus id autem facilis deserunt numquam, doloribus nesciunt laborum aspernatur possimus quisquam cum, ex quaerat ad.
                        Deleniti, molestias? Fuga aperiam doloremque ratione quia cumque quisquam qui architecto, quas pariatur asperiores molestias necessitatibus voluptatibus ipsum officiis optio accusantium sint tempore doloribus eligendi porro? Possimus aliquid eveniet dolores?
                        Alias dolore aut illo porro quo eveniet ex. Maxime nobis reprehenderit illo saepe, esse adipisci odio. Dolorem numquam aspernatur beatae expedita, modi soluta fuga? Ratione labore consectetur quia facilis illo.
                        Ratione voluptatibus veniam accusantium. Incidunt, laudantium dolore! Quibusdam nisi quae quis architecto rerum doloribus recusandae beatae consequatur optio, voluptatibus sit debitis corporis, similique omnis sunt pariatur repellat facilis maxime accusamus.
                        Rerum sapiente natus similique consequatur? Nam, dolores molestias dolorem magnam cumque unde corporis voluptatibus quam saepe sit. Consequuntur iure ipsa placeat voluptates architecto, quibusdam corporis ex! Esse quisquam aliquam ex.
                        Ipsum animi cum illum odio quaerat a voluptatibus facere, qui temporibus quis consequuntur nam, veritatis error nobis! Ad porro natus, impedit a quasi earum non tenetur nobis ratione tempora voluptatum.
                        Officia nisi, ex cum illo ullam qui ad quibusdam tenetur minima inventore, placeat deserunt sunt iusto. Aut repudiandae fugit illum inventore, repellendus doloribus veniam laborum vitae delectus, ducimus dolor consequuntur!
                        Rem mollitia quam consequuntur provident quod asperiores incidunt harum sed accusantium, accusamus suscipit facere quibusdam possimus dolores voluptate illo vel corrupti, dolore veniam labore ratione a. Dolores totam corporis ratione.
                        Sapiente pariatur alias autem quas, tempore sunt accusamus labore odit minus ad ratione aperiam consequuntur non quam fuga aliquid reiciendis distinctio provident! Aliquam nemo ullam rem quae corporis nostrum ratione?
                        Consectetur, aperiam quisquam error iste nemo sed quo explicabo, in nostrum, reiciendis illum sint labore ipsam est ducimus. Facere omnis consequatur deserunt eveniet ut sint cum rerum corrupti corporis. Provident.
                        Nesciunt nulla aliquid voluptatem natus officiis. Odio hic molestias maxime eaque quaerat, corrupti sapiente dicta in, a animi doloribus blanditiis pariatur quam, exercitationem placeat minima quo iste modi accusantium error.
                        Nostrum ullam est ducimus iste amet optio ut atque doloremque repellendus facilis cupiditate iusto, debitis quibusdam asperiores libero delectus unde, assumenda ex facere illum nemo soluta voluptas laborum. Sit, mollitia.
                        Sequi in doloribus beatae, qui sint assumenda nemo atque molestiae ipsum repellendus magnam eius veniam provident quod earum at, ipsa soluta maiores molestias deleniti expedita. Nihil dolor animi adipisci aperiam!
                        Cum, voluptas est esse, iure magni obcaecati repellat facilis voluptatem veritatis laboriosam illum voluptatum, reprehenderit aspernatur alias accusantium ab quod necessitatibus natus. Id blanditiis atque ducimus tempora sit, laudantium consectetur?
                        Consectetur officia error vero quia quae reprehenderit fuga quaerat nam obcaecati, eaque laudantium mollitia dignissimos consequuntur dolores eum necessitatibus tenetur incidunt illum, veritatis, ipsam modi at. Eaque ullam odio eveniet.
                    </p>
                    <p style={textStyle}>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus voluptates eveniet rerum reiciendis at veniam odio beatae eligendi error perspiciatis recusandae quis velit quo magni blanditiis cumque, quibusdam suscipit libero!
                        Omnis, dicta. Fugiat accusantium soluta tempore cum? Consequatur aspernatur excepturi illum sed, culpa animi nesciunt qui dignissimos magnam odio, suscipit eaque accusamus ipsum vero quaerat officia sequi odit. In, molestias.
                        Delectus temporibus fuga officia, mollitia incidunt est tenetur reiciendis modi quod excepturi molestiae ex atque dolore, voluptas fugiat expedita nam nesciunt dolorem, natus culpa saepe doloremque aperiam rem? Dolorem, doloribus.
                        Officia aspernatur optio inventore nobis quos porro mollitia nesciunt deleniti reprehenderit repudiandae quod iusto vero nemo, id, modi, ratione sed. Beatae enim explicabo aspernatur laudantium eos cupiditate autem ab porro?
                        Doloremque itaque, impedit velit nisi rerum cum sint sed, facere id, voluptatem cupiditate dignissimos? Accusamus totam delectus porro, minima, eius laborum esse impedit dignissimos, minus aspernatur consequuntur nemo blanditiis dicta!
                        Facere excepturi rerum veritatis beatae consectetur deleniti magni animi ipsa, quidem repellat, porro at. Temporibus id autem facilis deserunt numquam, doloribus nesciunt laborum aspernatur possimus quisquam cum, ex quaerat ad.
                        Deleniti, molestias? Fuga aperiam doloremque ratione quia cumque quisquam qui architecto, quas pariatur asperiores molestias necessitatibus voluptatibus ipsum officiis optio accusantium sint tempore doloribus eligendi porro? Possimus aliquid eveniet dolores?
                        Alias dolore aut illo porro quo eveniet ex. Maxime nobis reprehenderit illo saepe, esse adipisci odio. Dolorem numquam aspernatur beatae expedita, modi soluta fuga? Ratione labore consectetur quia facilis illo.
                        Ratione voluptatibus veniam accusantium. Incidunt, laudantium dolore! Quibusdam nisi quae quis architecto rerum doloribus recusandae beatae consequatur optio, voluptatibus sit debitis corporis, similique omnis sunt pariatur repellat facilis maxime accusamus.
                        Rerum sapiente natus similique consequatur? Nam, dolores molestias dolorem magnam cumque unde corporis voluptatibus quam saepe sit. Consequuntur iure ipsa placeat voluptates architecto, quibusdam corporis ex! Esse quisquam aliquam ex.
                        Ipsum animi cum illum odio quaerat a voluptatibus facere, qui temporibus quis consequuntur nam, veritatis error nobis! Ad porro natus, impedit a quasi earum non tenetur nobis ratione tempora voluptatum.
                        Officia nisi, ex cum illo ullam qui ad quibusdam tenetur minima inventore, placeat deserunt sunt iusto. Aut repudiandae fugit illum inventore, repellendus doloribus veniam laborum vitae delectus, ducimus dolor consequuntur!
                        Rem mollitia quam consequuntur provident quod asperiores incidunt harum sed accusantium, accusamus suscipit facere quibusdam possimus dolores voluptate illo vel corrupti, dolore veniam labore ratione a. Dolores totam corporis ratione.
                        Sapiente pariatur alias autem quas, tempore sunt accusamus labore odit minus ad ratione aperiam consequuntur non quam fuga aliquid reiciendis distinctio provident! Aliquam nemo ullam rem quae corporis nostrum ratione?
                        Consectetur, aperiam quisquam error iste nemo sed quo explicabo, in nostrum, reiciendis illum sint labore ipsam est ducimus. Facere omnis consequatur deserunt eveniet ut sint cum rerum corrupti corporis. Provident.
                        Nesciunt nulla aliquid voluptatem natus officiis. Odio hic molestias maxime eaque quaerat, corrupti sapiente dicta in, a animi doloribus blanditiis pariatur quam, exercitationem placeat minima quo iste modi accusantium error.
                        Nostrum ullam est ducimus iste amet optio ut atque doloremque repellendus facilis cupiditate iusto, debitis quibusdam asperiores libero delectus unde, assumenda ex facere illum nemo soluta voluptas laborum. Sit, mollitia.
                        Sequi in doloribus beatae, qui sint assumenda nemo atque molestiae ipsum repellendus magnam eius veniam provident quod earum at, ipsa soluta maiores molestias deleniti expedita. Nihil dolor animi adipisci aperiam!
                        Cum, voluptas est esse, iure magni obcaecati repellat facilis voluptatem veritatis laboriosam illum voluptatum, reprehenderit aspernatur alias accusantium ab quod necessitatibus natus. Id blanditiis atque ducimus tempora sit, laudantium consectetur?
                        Consectetur officia error vero quia quae reprehenderit fuga quaerat nam obcaecati, eaque laudantium mollitia dignissimos consequuntur dolores eum necessitatibus tenetur incidunt illum, veritatis, ipsam modi at. Eaque ullam odio eveniet.
                    </p>
                    <a href="/blog/exemplo" style={buttonStyle}>
                        Ler mais
                    </a>
                </article>
            </div>
        </>
    )
}