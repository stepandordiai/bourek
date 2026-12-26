import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import "./Breadcrumbs.scss";

type BreadcrumbsProps = {
	heading?: string;
	title: string;
};

const Breadcrumbs = ({ heading, title }: BreadcrumbsProps) => {
	const t = useTranslations();

	return (
		<div className="breadcrumbs">
			<h1 className="breadcrumbs__title">{heading ?? title}</h1>
			<nav>
				<Link className="breadcrumbs__link" href="/">
					{t("home_title")}
				</Link>
				<span aria-hidden="true"> | </span>
				<span className="breadcrumbs__link--inactive" aria-current="page">
					{title}
				</span>
			</nav>
		</div>
	);
};

export default Breadcrumbs;
