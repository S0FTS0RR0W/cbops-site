export function Footer() {
    return (
        <footer className="border-t border-t-slate-200">
            <div className="container py-8">
                <p className="text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} 2027 Charlie Brown. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

//add mini navbar at some point.